import fs from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import { ClientError } from "../models/client-error";
import { StatusCode } from "../models/enums";
import { Row, tecdocSqlService } from "./tecdoc-sql-service";
import { jobsDir, uploadFileService } from "./upload-file-service";

export { jobsDir };
export type JobStatus = "queued" | "running" | "done" | "failed";
export type OutputFormat = "csv" | "parquet" | "xlsx";

const formats: OutputFormat[] = ["csv", "parquet", "xlsx"];

interface JobModel {
    id: string;
    status: JobStatus;
    format: OutputFormat;
    fileId?: string;
    outputPath?: string;
    rowCount?: number;
    columns?: string[];
    preview?: Row[];
    previewError?: string;
    error?: string;
    createdAt: Date;
    finishedAt?: Date;
}

class TecdocJobService {

    private jobs = new Map<string, JobModel>();

    // one heavy job at a time: duckdb already uses all threads for a single query
    private queue: Promise<void> = Promise.resolve();

    // statements: 0..n "create temp table ..." steps, last one is the final select.
    // with a fileId, every statement can use the temp table `inputs`.
    public async createJob(fileId: string | undefined, statements: string[], format: OutputFormat = "csv") {
        // validate:
        const cleanStatements = tecdocSqlService.validate(statements);
        if (!formats.includes(format)) {
            throw new ClientError(StatusCode.BadRequest, "format must be csv, parquet or xlsx");
        }
        // throw now (not later in the job) if the file doesn't exist:
        if (fileId) await uploadFileService.getFilePath(fileId);
        // register job:
        const job: JobModel = { id: randomUUID(), status: "queued", format, fileId, createdAt: new Date() };
        this.jobs.set(job.id, job);
        // queue it (run never rejects, so the chain stays alive):
        this.queue = this.queue.then(() => this.run(job, cleanStatements));
        return this.toResponse(job);
    }

    public getJob(id: string) {
        return this.toResponse(this.getOrThrow(id));
    }

    public getResultPath(id: string): { filePath: string, fileName: string } {
        // get job:
        const job = this.getOrThrow(id);
        // throw if not ready:
        if (job.status !== "done" || !job.outputPath) {
            throw new ClientError(StatusCode.BadRequest, `Job is ${job.status}, result not ready`);
        }
        return { filePath: job.outputPath, fileName: `tecdoc-${id}.${job.format}` };
    }

    private async run(job: JobModel, statements: string[]): Promise<void> {
        job.status = "running";
        try {
            // result folder:
            const jobDir = path.join(jobsDir, "results", job.id);
            await fs.mkdir(jobDir, { recursive: true });
            const outputPath = path.join(jobDir, "result." + job.format);
            await tecdocSqlService.withSession(job.fileId, async connection => {
                if (job.format === "xlsx") {
                    await connection.run("install excel");
                    await connection.run("load excel");
                }
                // setup steps (no timeout: jobs may run long):
                for (const sql of statements.slice(0, -1)) {
                    await connection.run(sql);
                }
                // final select written straight to disk, never through node memory:
                const finalSql = statements[statements.length - 1];
                const outputSql = tecdocSqlService.quote(outputPath);
                const copy = await connection.runAndReadAll(`copy (${finalSql}) to ${outputSql} ${this.copyOptions(job.format)}`);
                job.rowCount = Number(copy.rowsChanged); // copy reports how many rows it wrote
                // preview read back from the file (every format). the file is already written,
                // so a failed preview must not fail the job:
                try {
                    const preview = await tecdocSqlService.readRows(connection, `select * from ${this.readFunction(job.format)}(${outputSql}) limit 50`);
                    job.columns = preview.columns;
                    job.preview = preview.rows;
                }
                catch (err: any) {
                    job.previewError = err?.message ?? String(err);
                }
            });
            // done:
            job.outputPath = outputPath;
            job.status = "done";
        }
        catch (err: any) {
            job.status = "failed";
            job.error = err?.message ?? String(err);
        }
        finally {
            job.finishedAt = new Date();
        }
    }

    private copyOptions(format: OutputFormat): string {
        switch (format) {
            case "csv": return "(format csv, header true)";
            case "parquet": return "(format parquet)";
            case "xlsx": return "(format xlsx, header true)";
        }
    }

    private readFunction(format: OutputFormat): string {
        switch (format) {
            case "csv": return "read_csv";
            case "parquet": return "read_parquet";
            case "xlsx": return "read_xlsx";
        }
    }

    private getOrThrow(id: string): JobModel {
        const job = this.jobs.get(id);
        if (!job) throw new ClientError(StatusCode.NotFound, "Job not found");
        return job;
    }

    // don't leak server paths to the client:
    private toResponse(job: JobModel) {
        const { outputPath, ...rest } = job;
        return rest;
    }
}

export const tecdocJobService = new TecdocJobService();