import { CallToolResult } from "@modelcontextprotocol/sdk/types";
import { OutputFormat, tecdocJobService } from "../services/free-tecdoc-query-service";
import { tecdocSqlService } from "../services/tecdoc-sql-service";
import { ImageRequestRow, tecdocImageService } from "../services/tecdoc-image-service";

// base url the worker can open (the ngrok url when exposed).
// read on every call, not at import time: .env may be loaded after this file is imported.
function publicBaseUrl(): string {
    return (process.env.PUBLIC_BASE_URL || "http://localhost:4000").replace(/\/+$/, "");
}

// tool output as compact json text:
function ok(data: unknown): CallToolResult {
    return { content: [{ type: "text", text: JSON.stringify(data) }] };
}

// errors go back to the llm (isError) so it can fix the sql and try again:
function fail(err: any): CallToolResult {
    return { content: [{ type: "text", text: `Error: ${err?.message ?? String(err)}` }], isError: true };
}

function sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}

class McpTools {

    public async getSchema(): Promise<CallToolResult> {
        try {
            const schema = await tecdocSqlService.getSchema();
            return ok(schema);
        }
        catch (err: any) { return fail(err); }
    }

    public async inspectTable(args: { table: string; sampleRows?: number }): Promise<CallToolResult> {
        try {
            const info = await tecdocSqlService.inspectTable(args.table, args.sampleRows ?? 5);
            return ok(info);
        }
        catch (err: any) { return fail(err); }
    }

    public async inspectUploadedFile(args: { fileId: string }): Promise<CallToolResult> {
        try {
            const info = await tecdocSqlService.inspectFile(args.fileId);
            return ok(info);
        }
        catch (err: any) { return fail(err); }
    }

    public async executeSql(args: { statements: string[]; fileId?: string; limit?: number }): Promise<CallToolResult> {
        try {
            const result = await tecdocSqlService.execute(args.statements, args.fileId, args.limit ?? 100);
            return ok(result);
        }
        catch (err: any) { return fail(err); }
    }

    public async createResult(args: { statements: string[]; fileId?: string; format?: OutputFormat }): Promise<CallToolResult> {
        try {
            const job = await tecdocJobService.createJob(args.fileId, args.statements, args.format ?? "csv");
            return ok({ ...job, next: "Call get_result with this jobId." });
        }
        catch (err: any) { return fail(err); }
    }

    // waits up to 25s so the llm doesn't need to poll in a tight loop:
    public async getResult(args: { jobId: string }): Promise<CallToolResult> {
        try {
            const deadline = Date.now() + 25_000;
            let job = tecdocJobService.getJob(args.jobId);
            while ((job.status === "queued" || job.status === "running") && Date.now() < deadline) {
                await sleep(1000);
                job = tecdocJobService.getJob(args.jobId);
            }
            if (job.status !== "done") return ok(job);
            const downloadUrl = `${publicBaseUrl()}/api/tecdoc/jobs/${job.id}/result`;
            return ok({ ...job, downloadUrl });
        }
        catch (err: any) { return fail(err); }
    }


    public async createImageZip(args: { fileId?: string; rows?: ImageRequestRow[] }): Promise<CallToolResult> {
        try {
            const job = await tecdocImageService.createJob(args);
            return ok({ ...job, next: "Call get_image_zip with this jobId." });
        }
        catch (err: any) { return fail(err); }
    }

    // waits up to 25s, like get_result:
    public async getImageZip(args: { jobId: string }): Promise<CallToolResult> {
        try {
            const deadline = Date.now() + 25_000;
            let job = tecdocImageService.getJob(args.jobId);
            while ((job.status === "queued" || job.status === "running") && Date.now() < deadline) {
                await sleep(1000);
                job = tecdocImageService.getJob(args.jobId);
            }
            if (job.status !== "done") return ok(job);
            const downloadUrl = `${publicBaseUrl()}/api/tecdoc/images/${job.id}/result`;
            return ok({ ...job, downloadUrl });
        }
        catch (err: any) { return fail(err); }
    }

}

export const mcpTools = new McpTools();