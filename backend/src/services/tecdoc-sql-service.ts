import path from "path";
import { DuckDBConnection, DuckDBValue } from "@duckdb/node-api";
import { dal } from "../utils/dal";
import { ClientError } from "../models/client-error";
import { StatusCode } from "../models/enums";
import { uploadFileService } from "./upload-file-service";

export type Row = Record<string, unknown>;

export interface QueryResult {
    columns: string[];
    rows: Row[];
}

class TecdocSqlService {

    // exploratory queries are cancelled after this:
    private readonly timeoutMs = Number(process.env.SQL_TIMEOUT_MS) || 60_000

    // fresh connection per call: own temp tables, all dropped on close.
    // with a fileId, the upload is loaded as temp table `inputs` first.
    public async withSession<T>(fileId: string | undefined, work: (connection: DuckDBConnection) => Promise<T>): Promise<T> {
        const connection = await dal.newConnection();
        try {
            if (fileId) {
                const filePath = await uploadFileService.getFilePath(fileId);
                for (const sql of this.loadInputSql(filePath)) {
                    await connection.run(sql);
                }
            }
            return await work(connection);
        }
        finally {
            dal.release(connection);
        }
    }

    // run a query with a timeout, rows as json-safe objects:
    public async readRows(connection: DuckDBConnection, sql: string, values: DuckDBValue[] = []): Promise<QueryResult> {
        return this.timed(connection, async () => {
            const reader = await connection.runAndReadAll(sql, values);
            return { columns: reader.columnNames(), rows: reader.getRowObjectsJson() as Row[] };
        });
    }

    // run a statement that returns nothing useful (create temp table ...):
    public async runStatement(connection: DuckDBConnection, sql: string): Promise<void> {
        await this.timed(connection, () => connection.run(sql));
    }

    // exploratory run: setup steps + final select, capped rows.
    public async execute(statements: string[], fileId?: string, limit = 100): Promise<QueryResult & { truncated: boolean }> {
        // validate:
        const cleanStatements = this.validate(statements);
        const cap = Math.min(Math.max(Math.floor(limit), 1), 500);
        return this.withSession(fileId, async connection => {
            // setup steps:
            for (const sql of cleanStatements.slice(0, -1)) {
                await this.runStatement(connection, sql);
            }
            // final select, one extra row to know if there is more:
            const finalSql = cleanStatements[cleanStatements.length - 1];
            const result = await this.readRows(connection, `select * from (${finalSql}) as q limit ${cap + 1}`);
            return { columns: result.columns, rows: result.rows.slice(0, cap), truncated: result.rows.length > cap };
        });
    }

    // every table/view with columns + estimated rows, plus the tecdoc notes:
    public async getSchema() {
        return this.withSession(undefined, async connection => {
            // columns:
            const columns = await this.readRows(connection, `
                select table_name, column_name, data_type
                from duckdb_columns()
                where database_name = current_database() and schema_name = 'main'
                order by table_name, column_index`);
            // estimated sizes (views have none):
            const sizes = await this.readRows(connection, `
                select table_name, estimated_size
                from duckdb_tables()
                where database_name = current_database() and schema_name = 'main'`);
            const sizeByTable = new Map(sizes.rows.map(row => [String(row.table_name), Number(row.estimated_size)]));
            // group: one line of columns per table (cheap in tokens):
            const tables = new Map<string, string[]>();
            for (const row of columns.rows) {
                const name = String(row.table_name);
                if (!tables.has(name)) tables.set(name, []);
                tables.get(name)!.push(`${row.column_name} ${row.data_type}`);
            }
            const result = [...tables].map(([name, cols]) => ({
                name,
                kind: sizeByTable.has(name) ? "table" : "view",
                estimatedRows: sizeByTable.get(name) ?? null,
                columns: cols.join(", ")
            }));
            
            return { tables: result };
        });
    }

    // columns + a few rows of one table/view:
    public async inspectTable(table: string, sampleRows = 5) {
        return this.withSession(undefined, async connection => {
            // only existing tables/views (no sql injection through the name):
            const exists = await this.readRows(connection, `
                select table_name from duckdb_tables() where database_name = current_database() and table_name = ?
                union all
                select view_name from duckdb_views() where database_name = current_database() and view_name = ?`, [table, table]);
            if (exists.rows.length === 0) {
                throw new ClientError(StatusCode.NotFound, `Table or view "${table}" not found. Call get_schema for the list.`);
            }
            // columns:
            const columns = await this.readRows(connection, `
                select column_name, data_type, is_nullable
                from duckdb_columns()
                where database_name = current_database() and table_name = ?
                order by column_index`, [table]);
            // sample (limit, not a random sample: random would scan 206M rows):
            const cap = Math.min(Math.max(Math.floor(sampleRows), 1), 20);
            const sample = await this.readRows(connection, `select * from "${table.replace(/"/g, '""')}" limit ${cap}`);
            return { table, columns: columns.rows, sampleRows: sample.rows };
        });
    }

    // columns, row count and sample of an uploaded file (as `inputs`):
    public async inspectFile(fileId: string) {
        return this.withSession(fileId, async connection => {
            const columns = await this.readRows(connection, "select column_name, column_type from (describe inputs)");
            const count = await this.readRows(connection, "select count(*)::integer as row_count from inputs");
            const sample = await this.readRows(connection, "select * from inputs limit 10");
            return {
                tableName: "inputs",
                rowCount: count.rows[0].row_count,
                columns: columns.rows,
                sampleRows: sample.rows
            };
        });
    }

    // setup steps must be temp tables, last must be a select. one statement each.
    public validate(statements: string[]): string[] {
        // throw on empty:
        if (!Array.isArray(statements) || statements.length === 0) {
            throw new ClientError(StatusCode.BadRequest, "statements must be a non-empty array of SQL strings");
        }
        // clean + check each:
        return statements.map((raw, i) => {
            const sql = String(raw).trim().replace(/;+\s*$/, "");
            const isLast = i === statements.length - 1;
            if (sql.includes(";")) {
                throw new ClientError(StatusCode.BadRequest, `Statement ${i + 1}: one statement per item`);
            }
            if (!isLast && !/^create\s+(or\s+replace\s+)?temp(orary)?\s+table\s/i.test(sql)) {
                throw new ClientError(StatusCode.BadRequest, `Statement ${i + 1}: setup steps may only create temp tables`);
            }
            if (isLast && !/^(select|with)\b/i.test(sql)) {
                throw new ClientError(StatusCode.BadRequest, "Last statement must be a SELECT");
            }
            return sql;
        });
    }

    // paths are generated by the server, never by the user; still escape quotes:
    public quote(filePath: string): string {
        return `'${filePath.replace(/\\/g, "/").replace(/'/g, "''")}'`;
    }

    // txt: one value per line -> input + key (normalised like ref_norm)
    // csv/xlsx: first row is the header, all columns as text
    private loadInputSql(filePath: string): string[] {
        const p = this.quote(filePath);
        switch (path.extname(filePath).toLowerCase()) {
            case ".txt":
                return [`create or replace temp table inputs as
                         select trim(column0) as input,
                                regexp_replace(upper(trim(column0)), '[^A-Z0-9]', '', 'g') as key
                         from read_csv(${p}, header=false, delim='\\t', columns={'column0': 'VARCHAR'})
                         where trim(column0) <> ''`];
            case ".csv":
                return [`create or replace temp table inputs as select * from read_csv(${p}, header=true, all_varchar=true)`];
            case ".xlsx":
                return ["install excel", "load excel",
                    `create or replace temp table inputs as select * from read_xlsx(${p}, header=true, all_varchar=true)`];
            default:
                throw new ClientError(StatusCode.BadRequest, "Upload a .txt, .csv or .xlsx file");
        }
    }

    // cancel the query when it runs too long:
    private async timed<T>(connection: DuckDBConnection, work: () => Promise<T>): Promise<T> {
        const timer = setTimeout(() => connection.interrupt(), this.timeoutMs);
        try {
            return await work();
        }
        catch (err: any) {
            if (/interrupt/i.test(err?.message ?? "")) {
                throw new ClientError(StatusCode.BadRequest,
                    `Query exceeded ${this.timeoutMs / 1000}s and was cancelled. Narrow it (fewer inputs, a brand_no filter) or run it with create_result.`);
            }
            throw err;
        }
        finally {
            clearTimeout(timer);
        }
    }
}

export const tecdocSqlService = new TecdocSqlService();