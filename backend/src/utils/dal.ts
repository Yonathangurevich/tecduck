// npm i @duckdb/node-api
import { DuckDBConnection, DuckDBInstance, DuckDBValue } from "@duckdb/node-api";
import { ClientError } from "../models/client-error";
import { StatusCode } from "../models/enums";
import { appConfig } from "./app-config";

class DAL {

    private instance: DuckDBInstance | null = null;
    private connection: DuckDBConnection | null = null;

    // connections handed out by newConnection() and not released yet:
    private activeConnections = 0;

    // true while the refresh swaps the database file:
    private paused = false;

    // path to the .duckdb file:
    private readonly dbPath = appConfig.duckdbPath;

    // open once, reuse until close():
    private async getConnection(): Promise<DuckDBConnection> {
        // refuse while the file is being swapped:
        if (this.paused) {
            throw new ClientError(StatusCode.ServiceUnavailable, "TecDoc data is being refreshed. Try again in a minute.");
        }
        if (this.connection) return this.connection;

        // create, not fromCache: close() must really release the file so the refresh can rename it.
        // read-only lets several processes open the same file at once:
        this.instance = await DuckDBInstance.create(this.dbPath, {
            access_mode: process.env.DUCKDB_READ_ONLY === "false" ? "READ_WRITE" : "READ_ONLY",
            threads: "4"
        });
        this.connection = await this.instance.connect();
        return this.connection;
    }

    // a fresh connection per job: temp tables belong to a connection,
    // so jobs never see each other's `inputs`. always give it back with release().
    public async newConnection(): Promise<DuckDBConnection> {
        await this.getConnection();
        const connection = await this.instance!.connect();
        this.activeConnections++;
        return connection;
    }

    // close a connection from newConnection() (drops its temp tables):
    public release(connection: DuckDBConnection): void {
        connection.closeSync();
        this.activeConnections = Math.max(0, this.activeConnections - 1);
    }

    // same signature as the mysql dal: sql with ? placeholders + values array
    public async execute(sql: string, values: DuckDBValue[] = []): Promise<unknown[]> {
        // get connection:
        const connection = await this.getConnection();

        // execute with bound params (never string-concat user input):
        const reader = await connection.runAndReadAll(sql, values);

        // rows as plain objects, bigint -> number when safe:
        const rows = reader.getRowObjectsJS();
        return rows.map(row => this.normalizeRow(row));
    }

    // for the refresh: stop new queries, wait for running ones, close the file:
    public async pauseAndClose(maxWaitMs = 10 * 60_000): Promise<void> {
        this.paused = true;
        const deadline = Date.now() + maxWaitMs;
        while (this.activeConnections > 0) {
            if (Date.now() > deadline) {
                this.paused = false;
                throw new Error(`${this.activeConnections} queries still running after ${maxWaitMs / 1000}s, swap cancelled`);
            }
            await new Promise(resolve => setTimeout(resolve, 1000));
        }
        this.close();
    }

    // allow queries again (the next one reopens the new file):
    public resume(): void {
        this.paused = false;
    }

    // duckdb returns BIGINT/HUGEINT as bigint, which JSON.stringify can't handle:
    private normalizeRow(row: Record<string, unknown>): Record<string, unknown> {
        const result: Record<string, unknown> = {};
        for (const [key, value] of Object.entries(row)) {
            if (typeof value === "bigint") {
                result[key] = value <= BigInt(Number.MAX_SAFE_INTEGER) && value >= BigInt(Number.MIN_SAFE_INTEGER)
                    ? Number(value)
                    : value.toString();
            } else {
                result[key] = value;
            }
        }
        return result;
    }

    // call on shutdown (SIGINT / SIGTERM), and before the refresh swaps the file:
    public close(): void {
        this.connection?.closeSync();
        this.instance?.closeSync();
        this.connection = null;
        this.instance = null;
    }
}

export const dal = new DAL();