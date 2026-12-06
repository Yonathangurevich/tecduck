// Discover what is in the TecDoc delivery folders, without the server and without loading anything.
//
//   npx tsx src/scripts/tecdoc-discover.ts M:/TECDOC_DATA            sample: 20 files per table, ~1 minute
//   npx tsx src/scripts/tecdoc-discover.ts M:/TECDOC_DATA --full     every line of every file (DuckDB, ~10-20 minutes)
//
// Writes tecdoc-discovery.md where you run it.

import fs from "fs/promises";
import path from "path";
import { DuckDBConnection, DuckDBInstance } from "@duckdb/node-api";
import { tafSpec } from "../utils/taf-spec";

const args = process.argv.slice(2);
const full = args.includes("--full");
const root = args.find(a => !a.startsWith("--")) || process.env.TECDOC_ROOT || "M:/TECDOC_DATA";
const dbPath = process.env.DUCKDB_PATH || "E:/TECDOC/tecdoc.duckdb";
const sampleFiles = 20;       // files checked per table (spread over the folder)
const linesPerFile = 200;     // lines checked per sampled file
const shownLines = 3;         // raw lines printed in the report

interface FileInfo { path: string; size: number; brand: string | null; }
interface TableFiles { table: string; source: string; files: FileInfo[]; }

// where the table number sits: supplier style "art(22) brand(4) table(3)" or short "brand(4) table(3)"
interface HeaderCheck {
    lines: number;
    minLength: number;
    maxLength: number;
    tableAt26: number;   // lines with the table number at 26-28
    tableAt4: number;    // lines with the table number at 4-6
    brandMatches: number; // lines whose brand (22-25) equals the file name suffix
}

async function main(): Promise<void> {
    const started = Date.now();
    const { tables, stray } = await scan();
    const loaded = await loadedTables();
    const duck = full ? await (await DuckDBInstance.create(":memory:")).connect() : null;

    const summary: string[] = [];
    const details: string[] = [];
    for (const t of tables) {
        process.stdout.write(`table ${t.table} (${t.files.length} files)... `);
        const nonEmpty = t.files.filter(f => f.size > 0);
        const check = nonEmpty.length === 0 ? null : duck ? await fullCheck(duck, t.table, nonEmpty) : await sampleCheck(t.table, nonEmpty);
        console.log(check ? `${check.lines} lines checked` : "no data");
        summary.push(summaryRow(t, nonEmpty.length, check, loaded));
        details.push(...await describe(t, nonEmpty, check));
    }

    const out = [
        `# TecDoc delivery: ${root}`, "",
        `Database: ${dbPath} | mode: ${full ? "full (every line)" : `sample (${sampleFiles} files x ${linesPerFile} lines per table)`} | ${Math.round((Date.now() - started) / 1000)}s`, "",
        "Supplier tables are one file per brand (`203.0001` = table 203, brand 1). Reference tables come as one `.dat` per table (no brand). TEMP holds supplier tables the move script didn't move.", "",
        "| table | source | files | empty | MB | layout | record length (expected / seen) | header | in database |",
        "|---|---|---|---|---|---|---|---|---|",
        ...summary, "",
        "Record length: lines may be SHORTER than expected (TecDoc cuts trailing blanks). LONGER means the layout is wrong.",
        "Header: where the table number was found, and whether the brand inside the line matches the file name.", ""
    ];
    if (stray.length) {
        out.push("## Files in the wrong folder", "", "Not loaded from these folders (the file name says another table):", "");
        for (const s of stray.slice(0, 50)) out.push(`- \`${s}\``);
        if (stray.length > 50) out.push(`- ... and ${stray.length - 50} more`);
        out.push("");
    }
    out.push(...details);

    await fs.writeFile("tecdoc-discovery.md", out.join("\n"), "utf8");
    console.log(`\nDone: ${tables.length} tables in ${Math.round((Date.now() - started) / 1000)}s. Open tecdoc-discovery.md`);
    process.exit(0);
}

function summaryRow(t: TableFiles, nonEmpty: number, check: HeaderCheck | null, loaded: Map<string, number>): string {
    const spec = tafSpec[t.table];
    const mb = Math.round(t.files.reduce((s, f) => s + f.size, 0) / 1048576);
    const seen = check ? `${check.minLength}–${check.maxLength}` : "-";
    const tooLong = spec && check && check.maxLength > spec.recordLength ? " **too long**" : "";
    return `| ${t.table} | ${t.source} | ${t.files.length} | ${t.files.length - nonEmpty} | ${mb} | ${spec ? "yes" : "**no**"} | `
        + `${spec ? spec.recordLength : "?"} / ${seen}${tooLong} | ${headerText(check)} | `
        + `${loaded.has(t.table) ? `yes (${loaded.get(t.table)} rows)` : "**no**"} |`;
}

function headerText(check: HeaderCheck | null): string {
    if (!check) return "-";
    const where = check.tableAt26 === check.lines ? "table no. at 26–28"
        : check.tableAt4 === check.lines ? "table no. at 4–6"
        : check.tableAt26 === 0 && check.tableAt4 === 0 ? "**table no. not found**"
        : `**mixed** (26: ${check.tableAt26}, 4: ${check.tableAt4} of ${check.lines})`;
    const brand = check.tableAt26 === check.lines && check.brandMatches >= 0
        ? (check.brandMatches === check.lines ? ", brand OK" : `, **brand differs in ${check.lines - check.brandMatches} lines**`) : "";
    return where + brand;
}

// ---------------------------------------------------------------- checks

// 20 files spread over the folder, first 200 lines each:
async function sampleCheck(table: string, files: FileInfo[]): Promise<HeaderCheck> {
    const step = Math.max(1, Math.floor(files.length / sampleFiles));
    const picked = files.filter((_, i) => i % step === 0).slice(0, sampleFiles);
    const check: HeaderCheck = { lines: 0, minLength: Infinity, maxLength: 0, tableAt26: 0, tableAt4: 0, brandMatches: 0 };
    for (const file of picked) {
        for (const line of await readLines(file.path, linesPerFile)) {
            check.lines++;
            check.minLength = Math.min(check.minLength, line.length);
            check.maxLength = Math.max(check.maxLength, line.length);
            if (line.substring(26, 29) === table) check.tableAt26++;
            if (line.substring(4, 7) === table) check.tableAt4++;
            if (file.brand === null || line.substring(22, 26) === file.brand) check.brandMatches++;
        }
    }
    if (check.lines === 0) check.minLength = 0;
    return check;
}

// every line of every file, counted by duckdb:
async function fullCheck(duck: DuckDBConnection, table: string, files: FileInfo[]): Promise<HeaderCheck> {
    const list = files.map(f => `'${f.path.replace(/\\/g, "/").replace(/'/g, "''")}'`).join(", ");
    const reader = await duck.runAndReadAll(`
        SELECT count(*)::BIGINT AS lines,
               coalesce(min(length(line)), 0)::BIGINT AS min_len,
               coalesce(max(length(line)), 0)::BIGINT AS max_len,
               count(*) FILTER (WHERE substr(line, 27, 3) = '${table}')::BIGINT AS at26,
               count(*) FILTER (WHERE substr(line, 5, 3) = '${table}')::BIGINT AS at4,
               count(*) FILTER (WHERE NOT regexp_matches(filename, '\\.\\d{4}$')
                                 OR substr(line, 23, 4) = right(filename, 4))::BIGINT AS brand_ok
        FROM read_csv([${list}], header=false, columns={'line': 'VARCHAR'}, delim='\u001f', quote='', escape='',
                      auto_detect=false, strict_mode=false, null_padding=true, filename=true)
        WHERE trim(line) <> ''`);
    const r = reader.getRowObjectsJS()[0];
    return { lines: Number(r.lines), minLength: Number(r.min_len), maxLength: Number(r.max_len),
        tableAt26: Number(r.at26), tableAt4: Number(r.at4), brandMatches: Number(r.brand_ok) };
}

// ---------------------------------------------------------------- report section

async function describe(t: TableFiles, nonEmpty: FileInfo[], check: HeaderCheck | null): Promise<string[]> {
    const spec = tafSpec[t.table];
    const sample = nonEmpty[0];
    const lines = [`## Table ${t.table} (${t.source})`, "", `Sample file: \`${sample?.path ?? "none"}\` | ${headerText(check)}`, ""];
    if (!sample) return [...lines, "All files are empty.", ""];

    const raw = await readLines(sample.path, shownLines);
    const width = Math.max(...raw.map(s => s.length), spec?.recordLength ?? 0);
    lines.push("```", ruler(width, true), ruler(width, false), ...raw.map(s => s.replace(/ /g, "·")), "```", "");

    if (!spec) {
        lines.push("**No layout yet.** Column positions for this table come from the TecDoc Data Format PDF.", "");
        return lines;
    }
    lines.push("| column | positions | type | value in line 1 |", "|---|---|---|---|");
    const first = raw[0].padEnd(spec.recordLength, " ");
    for (const [name, pos, len, type] of spec.columns) {
        lines.push(`| ${name} | ${pos}–${pos + len - 1} | ${type === "N" ? "number" : "text"} | \`${first.substring(pos, pos + len).replace(/ /g, "·")}\` |`);
    }
    lines.push("");
    return lines;
}

function ruler(width: number, tens: boolean): string {
    let s = "";
    for (let i = 0; i < width; i++) s += tens ? (i % 10 === 0 ? String(Math.floor(i / 10) % 10) : " ") : String(i % 10);
    return s;
}

// first lines of a file (utf-8 or utf-16, bom removed):
async function readLines(file: string, count: number): Promise<string[]> {
    const handle = await fs.open(file, "r");
    try {
        const buffer = Buffer.alloc(256 * 1024);
        const { bytesRead } = await handle.read(buffer, 0, buffer.length, 0);
        const bytes = buffer.subarray(0, bytesRead);
        const utf16 = bytes[0] === 0xff && bytes[1] === 0xfe;
        const text = (utf16 ? bytes.toString("utf16le") : bytes.toString("utf8")).replace(/^\uFEFF/, "");
        const lines = text.split(/\r?\n/).filter(line => line.trim());
        if (bytesRead === buffer.length) lines.pop(); // last line may be cut by the buffer
        return lines.slice(0, count);
    }
    finally { await handle.close(); }
}

// ---------------------------------------------------------------- scan

// <tbl>_input_files/<tbl>.<brand>, newest REFERENCE_DATA_*/<tbl>.dat, TEMP leftovers <tbl>.<brand>:
async function scan(): Promise<{ tables: TableFiles[]; stray: string[] }> {
    const result = new Map<string, TableFiles>();
    const stray: string[] = [];

    for (const entry of await readDir(root)) {
        const m = entry.isDirectory() ? /^(\d{3})_input_files$/.exec(entry.name) : null;
        if (!m) continue;
        const dir = path.join(root, entry.name);
        const all = await list(dir, /^\d{3}\.\d{4}$/, false);
        result.set(m[1], { table: m[1], source: entry.name, files: all.filter(f => path.basename(f.path).startsWith(m[1] + ".")) });
        stray.push(...all.filter(f => !path.basename(f.path).startsWith(m[1] + ".")).map(f => f.path));
    }

    const refDirs = (await readDir(root)).filter(e => e.isDirectory() && /^REFERENCE_DATA/i.test(e.name)).map(e => e.name)
        .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));
    if (refDirs.length) {
        for (const f of await list(path.join(root, refDirs[0]), /^\d{3}\.dat$/i, false)) {
            const table = path.basename(f.path).slice(0, 3);
            if (!result.has(table)) result.set(table, { table, source: refDirs[0], files: [f] });
        }
    }

    const temp = process.env.TECDOC_TEMP || path.join(root, "DataPackage_download", "TEMP");
    for (const f of await list(temp, /^\d{3}\.(\d{4}|dat)$/i, true)) {
        const table = path.basename(f.path).slice(0, 3);
        if (result.has(table) && result.get(table)!.source !== "TEMP") continue;
        if (!result.has(table)) result.set(table, { table, source: "TEMP", files: [] });
        result.get(table)!.files.push(f);
    }
    return { tables: [...result.values()].sort((a, b) => a.table.localeCompare(b.table)), stray };
}

async function list(dir: string, pattern: RegExp, recursive: boolean): Promise<FileInfo[]> {
    const out: FileInfo[] = [];
    for (const entry of await readDir(dir)) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory() && recursive) out.push(...await list(full, pattern, true));
        else if (entry.isFile() && pattern.test(entry.name)) {
            const brand = /\.(\d{4})$/.exec(entry.name);
            out.push({ path: full, size: (await fs.stat(full)).size, brand: brand ? brand[1] : null });
        }
    }
    return out;
}

async function readDir(dir: string) {
    return fs.readdir(dir, { withFileTypes: true }).catch(() => []);
}

// "203" -> rows (read-only, works while the server is running):
async function loadedTables(): Promise<Map<string, number>> {
    const map = new Map<string, number>();
    try {
        const instance = await DuckDBInstance.create(dbPath, { access_mode: "READ_ONLY" });
        const connection = await instance.connect();
        const reader = await connection.runAndReadAll("SELECT table_name, estimated_size FROM duckdb_tables() WHERE schema_name = 'main'");
        for (const row of reader.getRowObjectsJS()) {
            const m = /^t(\d{3})$/.exec(String(row.table_name));
            if (m) map.set(m[1], Number(row.estimated_size));
        }
        connection.closeSync();
        instance.closeSync();
    }
    catch (err: any) { console.log("Database not read:", err.message); }
    return map;
}

main().catch(err => { console.error(err); process.exit(1); });