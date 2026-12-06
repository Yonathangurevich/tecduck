import fs from "fs/promises";
import path from "path";
import { DuckDBConnection, DuckDBInstance } from "@duckdb/node-api";
import { dal } from "../utils/dal";
import { ClientError } from "../models/client-error";
import { StatusCode } from "../models/enums";
import { derivedColumns, derivedTables, tafSpec } from "../utils/taf-spec";
import { appConfig } from "../utils/app-config";

// where the unzipped tecdoc delivery lives (the folders Move_Tecdoc_DATA.bat fills):
const tecdocRoot = process.env.TECDOC_ROOT || "M:/TECDOC_DATA";

// abort the swap when a table lost more than this share of its rows (0.1 = 10%):
const maxRowDrop = Number(process.env.TECDOC_MAX_ROW_DROP) || 0.1;

// a character that never appears in TAF files, so read_csv returns each line as one column:
const lineSeparator = "\u001f";

type SourceKind = "supplier" | "reference" | "temp";

interface SourceFile {
    path: string;
    size: number;
}

interface SourceGroup {
    source: SourceKind;
    files: SourceFile[];
}

export interface InventoryRow {
    table: string;
    source: SourceKind | "database-only";
    files: number;
    emptyFiles: number;
    megabytes: number;
    hasLayout: boolean;
    databaseRows: number | null;
    // loaded: in the db | missing: layout ready, not in the db yet | no-layout: needs its layout in taf-spec.ts
    // no-files: in the db but not in the current delivery
    status: "loaded" | "missing" | "no-layout" | "no-files";
}

export interface RefreshStatus {
    state: "idle" | "running" | "done" | "failed";
    step?: string;
    startedAt?: Date;
    finishedAt?: Date;
    tables: { table: string; rows: number; previousRows: number | null; seconds: number }[];
    carriedOver: string[];
    warnings: string[];
    error?: string;
}

class TecdocRefreshService {

    private status: RefreshStatus = { state: "idle", tables: [], carriedOver: [], warnings: [] };

    // ------------------------------------------------------------------ inventory

    // every table in the delivery folders vs what is in the database:
    public async inventory(): Promise<InventoryRow[]> {
        const groups = await this.scanSources();
        const databaseRows = await this.currentRowCounts();
        const rows: InventoryRow[] = [];

        for (const [table, group] of [...groups].sort()) {
            const empty = group.files.filter(file => file.size === 0).length;
            const hasLayout = !!tafSpec[table];
            const dbRows = databaseRows.get(table) ?? null;
            rows.push({
                table,
                source: group.source,
                files: group.files.length,
                emptyFiles: empty,
                megabytes: Math.round(group.files.reduce((sum, file) => sum + file.size, 0) / 1048576),
                hasLayout,
                databaseRows: dbRows,
                status: dbRows !== null ? "loaded" : hasLayout ? "missing" : "no-layout"
            });
        }

        // tables in the db that this delivery doesn't have:
        for (const [table, dbRows] of databaseRows) {
            if (groups.has(table)) continue;
            rows.push({ table, source: "database-only", files: 0, emptyFiles: 0, megabytes: 0,
                hasLayout: !!tafSpec[table], databaseRows: dbRows, status: "no-files" });
        }
        return rows;
    }

    // ------------------------------------------------------------------ refresh

    public getStatus(): RefreshStatus {
        return this.status;
    }

    // full rebuild into a new file, then swap. the same run fills missing tables and refreshes old ones,
    // because every tecdoc delivery is a full snapshot.
    public start(force = false): RefreshStatus {
        if (this.status.state === "running") {
            throw new ClientError(StatusCode.BadRequest, `A refresh is already running (step: ${this.status.step})`);
        }
        this.status = { state: "running", startedAt: new Date(), tables: [], carriedOver: [], warnings: [] };
        this.run(force); // not awaited on purpose: poll getStatus()
        return this.status;
    }

    private async run(force: boolean): Promise<void> {
        const current = path.resolve(appConfig.duckdbPath);
        const base = current.replace(/\.duckdb$/i, "");
        const next = base + ".next.duckdb";
        const backup = base + ".backup.duckdb";

        try {
            // 1. what is in the delivery:
            this.step("scanning delivery folders");
            const groups = await this.scanSources();
            const previousRows = await this.currentRowCounts();
            const loadable = [...groups].filter(([table, group]) => tafSpec[table] && group.files.some(file => file.size > 0));
            if (loadable.length === 0) {
                // e.g. the M: drive is not connected: never replace good data with an empty build
                throw new Error(`No TecDoc files found under ${tecdocRoot}. Nothing was changed.`);
            }

            // 2. room for a second copy of the database:
            this.step("checking disk space");
            await this.checkDiskSpace(current);

            // 3. build the new file next to the current one (the api keeps serving the old file meanwhile):
            await this.removeDatabaseFile(next);
            const instance = await DuckDBInstance.create(next);
            const connection = await instance.connect();
            try {
                await connection.run("SET preserve_insertion_order = false"); // less memory for big loads

                // reference tables first, then supplier tables:
                const order = [...groups].sort(([a, ga], [b, gb]) =>
                    (ga.source === "reference" ? 0 : 1) - (gb.source === "reference" ? 0 : 1) || a.localeCompare(b));

                for (const [table, group] of order) {
                    if (!tafSpec[table]) continue; // listed by inventory as no-layout
                    const files = group.files.filter(file => file.size > 0); // empty files break read_csv
                    if (files.length === 0) continue;
                    this.step(`loading t${table} (${files.length} files)`);
                    const started = Date.now();
                    const rows = await this.loadTable(connection, table, files);
                    this.status.tables.push({ table: "t" + table, rows, previousRows: previousRows.get(table) ?? null,
                        seconds: Math.round((Date.now() - started) / 1000) });
                }

                // 4. keep everything that doesn't come from the delivery (brands, company tables, views):
                await this.carryOver(connection, current);

                // 5. derived tables:
                for (const derived of derivedTables) {
                    const missing = derived.requires.filter(name => !this.status.tables.some(t => t.table === name));
                    if (missing.length) continue;
                    this.step(`building ${derived.name}`);
                    await connection.run(`DROP TABLE IF EXISTS ${derived.name}`);
                    await connection.run(derived.sql);
                }

                // 6. views last, they need the tables:
                await this.copyViews(connection);
                await connection.run("DETACH DATABASE IF EXISTS old");

                // 7. sanity check before replacing anything:
                this.step("verifying row counts");
                this.verify(force);

                await connection.run("CHECKPOINT");
            }
            finally {
                connection.closeSync();
                instance.closeSync();
            }

            // 8. swap: exactly one backup, the previous one is replaced:
            this.step("waiting for running queries, then swapping files");
            await dal.pauseAndClose();
            try {
                await this.removeDatabaseFile(backup);
                // a .wal file belongs to its database file: it moves with it
                await this.moveDatabaseFile(current, backup);
                await this.moveDatabaseFile(next, current);
            }
            catch (err) {
                // the new file didn't land: put the old one back
                if (!(await this.exists(current)) && await this.exists(backup)) await this.moveDatabaseFile(backup, current);
                throw err;
            }
            finally {
                dal.resume(); // the next query reopens the (new) file
            }

            this.status.state = "done";
            this.step("done");
        }
        catch (err: any) {
            this.status.state = "failed";
            this.status.error = err?.message ?? String(err);
            await this.removeDatabaseFile(next).catch(() => { }); // free the disk space again
        }
        finally {
            this.status.finishedAt = new Date();
        }
    }

    // one TAF table: every file read as raw lines, columns cut by position:
    private async loadTable(connection: DuckDBConnection, table: string, files: SourceFile[]): Promise<number> {
        const spec = tafSpec[table];

        // fixed-width slicing (substr is 1-based; a short line just gives '' = NULL):
        const columns = spec.columns
            .filter(([name]) => !name.startsWith("_"))
            .map(([name, pos, len, type]) => {
                const raw = `nullif(trim(substr(line, ${pos + 1}, ${len})), '')`;
                return type === "N" ? `TRY_CAST(${raw} AS BIGINT) AS "${name}"` : `${raw} AS "${name}"`;
            });

        // files grouped by encoding (most are utf-8; a bom is skipped by duckdb):
        const byEncoding = new Map<string, string[]>();
        for (const file of files) {
            const encoding = await this.sniffEncoding(file.path);
            if (!byEncoding.has(encoding)) byEncoding.set(encoding, []);
            byEncoding.get(encoding)!.push(this.quote(file.path));
        }
        const sources = [...byEncoding].map(([encoding, paths]) =>
            `SELECT line FROM read_csv([${paths.join(", ")}], header=false, columns={'line': 'VARCHAR'},
                delim='${lineSeparator}', quote='', escape='', auto_detect=false,
                strict_mode=false, null_padding=true, encoding='${encoding}')`).join(" UNION ALL ");

        // derived columns (e.g. t203.ref_norm):
        const extra = (derivedColumns[table] ?? []).map(sql => ", " + sql).join("");

        await connection.run(`DROP TABLE IF EXISTS t${table}`);
        await connection.run(`CREATE TABLE t${table} AS
            SELECT *${extra} FROM (
                SELECT ${columns.join(", ")} FROM (${sources}) AS raw WHERE trim(line) <> ''
            ) AS parsed`);

        const count = await connection.runAndReadAll(`SELECT count(*)::BIGINT AS n FROM t${table}`);
        return Number(count.getRowObjectsJS()[0].n);
    }

    // copy tables that the delivery doesn't rebuild: brands, category_final, any company table,
    // and tecdoc tables missing from this delivery (kept rather than lost):
    private async carryOver(connection: DuckDBConnection, current: string): Promise<void> {
        this.step("copying company tables from the current database");
        if (!(await this.exists(current))) return;
        await connection.run(`ATTACH ${this.quote(current)} AS old (READ_ONLY)`);

        const loaded = new Set(this.status.tables.map(t => t.table));
        const derived = new Set(derivedTables.map(d => d.name));
        const oldTables = await connection.runAndReadAll(
            "SELECT table_name FROM duckdb_tables() WHERE database_name = 'old' AND schema_name = 'main'");

        for (const row of oldTables.getRowObjectsJS()) {
            const name = String(row.table_name);
            if (loaded.has(name) || derived.has(name)) continue;
            await connection.run(`CREATE TABLE "${name}" AS SELECT * FROM old.main."${name}"`);
            this.status.carriedOver.push(name);
            if (/^t\d{3}$/.test(name)) {
                this.status.warnings.push(`${name} is not in this delivery: kept the previous data`);
            }
        }
        if (this.status.carriedOver.includes("brands")) {
            this.status.warnings.push("brands copied from the previous database (it is built from table 040 by build_brands.py)");
        }
    }

    // recreate the views of the old database (several passes, views can depend on views):
    private async copyViews(connection: DuckDBConnection): Promise<void> {
        this.step("recreating views");
        const result = await connection.runAndReadAll(
            "SELECT view_name, sql FROM duckdb_views() WHERE database_name = 'old' AND NOT internal");
        let pending = result.getRowObjectsJS().map(row => ({ name: String(row.view_name), sql: String(row.sql), error: "" }));

        for (let pass = 0; pass < 5 && pending.length > 0; pass++) {
            const failed: typeof pending = [];
            for (const view of pending) {
                try {
                    await connection.run(view.sql);
                }
                catch (err: any) {
                    failed.push({ ...view, error: err?.message ?? String(err) });
                }
            }
            if (failed.length === pending.length) {
                pending = failed;
                break; // no progress
            }
            pending = failed;
        }
        for (const view of pending) {
            this.status.warnings.push(`view ${view.name} not recreated: ${view.error}`);
        }
    }

    // a table that shrank a lot usually means a broken delivery or a parsing problem:
    private verify(force: boolean): void {
        const problems = this.status.tables
            .filter(t => t.previousRows && t.rows < t.previousRows * (1 - maxRowDrop))
            .map(t => `${t.table}: ${t.previousRows} -> ${t.rows} rows`);
        if (problems.length === 0) return;
        if (force) {
            this.status.warnings.push(...problems.map(p => "row drop accepted (force): " + p));
            return;
        }
        throw new Error(`Row counts dropped more than ${maxRowDrop * 100}%, nothing was replaced. `
            + `Check the delivery, or run again with force. ${problems.join("; ")}`);
    }

    // ------------------------------------------------------------------ helpers

    private step(text: string): void {
        this.status.step = text;
    }

    // supplier: <root>/<tbl>_input_files/<tbl>.<brand>
    // reference: newest <root>/REFERENCE_DATA_*/<tbl>.dat
    // temp: tables the move script left in TEMP (040, 001, 212, ...)
    private async scanSources(): Promise<Map<string, SourceGroup>> {
        const groups = new Map<string, SourceGroup>();

        for (const entry of await this.readDir(tecdocRoot)) {
            const match = entry.isDirectory() ? /^(\d{3})_input_files$/.exec(entry.name) : null;
            if (!match) continue;
            const files = await this.listFiles(path.join(tecdocRoot, entry.name), new RegExp(`^${match[1]}\\.\\d{4}$`), false);
            groups.set(match[1], { source: "supplier", files });
        }

        const referenceDir = await this.findReferenceDir();
        if (referenceDir) {
            for (const file of await this.listFiles(referenceDir, /^\d{3}\.dat$/i, false)) {
                const table = path.basename(file.path).slice(0, 3);
                if (!groups.has(table)) groups.set(table, { source: "reference", files: [file] });
            }
        }

        const tempDir = process.env.TECDOC_TEMP || path.join(tecdocRoot, "DataPackage_download", "TEMP");
        const tempGroups = new Map<string, SourceFile[]>();
        for (const file of await this.listFiles(tempDir, /^\d{3}\.(\d{4}|dat)$/i, true)) {
            const table = path.basename(file.path).slice(0, 3);
            if (groups.has(table)) continue;
            if (!tempGroups.has(table)) tempGroups.set(table, []);
            tempGroups.get(table)!.push(file);
        }
        for (const [table, files] of tempGroups) groups.set(table, { source: "temp", files });

        return groups;
    }

    private async findReferenceDir(): Promise<string | null> {
        if (process.env.TECDOC_REF_DIR) return process.env.TECDOC_REF_DIR;
        const dirs = (await this.readDir(tecdocRoot))
            .filter(entry => entry.isDirectory() && /^REFERENCE_DATA/i.test(entry.name))
            .map(entry => entry.name)
            .sort((a, b) => b.localeCompare(a, undefined, { numeric: true })); // newest release first
        return dirs.length ? path.join(tecdocRoot, dirs[0]) : null;
    }

    private async listFiles(dir: string, pattern: RegExp, recursive: boolean): Promise<SourceFile[]> {
        const result: SourceFile[] = [];
        for (const entry of await this.readDir(dir)) {
            const full = path.join(dir, entry.name);
            if (entry.isDirectory() && recursive) {
                result.push(...await this.listFiles(full, pattern, true));
            }
            else if (entry.isFile() && pattern.test(entry.name)) {
                const stat = await fs.stat(full);
                result.push({ path: full, size: stat.size });
            }
        }
        return result;
    }

    private async readDir(dir: string) {
        return fs.readdir(dir, { withFileTypes: true }).catch(() => []);
    }

    // "203" -> rows, for every tNNN table in the database being served:
    private async currentRowCounts(): Promise<Map<string, number>> {
        const counts = new Map<string, number>();
        try {
            const rows = await dal.execute(`SELECT table_name, estimated_size FROM duckdb_tables()
                WHERE database_name = current_database() AND schema_name = 'main'`) as { table_name: string; estimated_size: number }[];
            for (const row of rows) {
                const match = /^t(\d{3})$/.exec(row.table_name);
                if (match) counts.set(match[1], Number(row.estimated_size));
            }
        }
        catch { /* no database yet */ }
        return counts;
    }

    private async checkDiskSpace(current: string): Promise<void> {
        const currentSize = (await fs.stat(current).catch(() => null))?.size ?? 0;
        const disk = await fs.statfs(path.dirname(current)).catch(() => null);
        if (!disk || currentSize === 0) return;
        const free = disk.bavail * disk.bsize;
        if (free < currentSize * 1.3) {
            throw new Error(`Not enough disk space: ${Math.round(free / 1e9)} GB free, `
                + `the new database needs about ${Math.round(currentSize * 1.3 / 1e9)} GB`);
        }
    }

    private async sniffEncoding(filePath: string): Promise<string> {
        const handle = await fs.open(filePath, "r");
        try {
            const buffer = Buffer.alloc(2);
            await handle.read(buffer, 0, 2, 0);
            return (buffer[0] === 0xff && buffer[1] === 0xfe) || (buffer[0] === 0xfe && buffer[1] === 0xff) ? "utf-16" : "utf-8";
        }
        finally {
            await handle.close();
        }
    }

    private async removeDatabaseFile(filePath: string): Promise<void> {
        await fs.rm(filePath, { force: true });
        await fs.rm(filePath + ".wal", { force: true });
    }

    // rename a database file together with its .wal (if any):
    private async moveDatabaseFile(from: string, to: string): Promise<void> {
        if (!(await this.exists(from))) return;
        await fs.rm(to + ".wal", { force: true });
        await fs.rename(from, to);
        if (await this.exists(from + ".wal")) await fs.rename(from + ".wal", to + ".wal");
    }

    private async exists(filePath: string): Promise<boolean> {
        return fs.access(filePath).then(() => true).catch(() => false);
    }

    private quote(filePath: string): string {
        return `'${filePath.replace(/\\/g, "/").replace(/'/g, "''")}'`;
    }
}

export const tecdocRefreshService = new TecdocRefreshService();