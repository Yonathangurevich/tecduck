import { McpServer } from "@modelcontextprotocol/sdk/server/mcp";
import z from "zod";
import { mcpTools } from "./mcp-tools";

// shared by execute_sql and create_result:
const statementsSchema = z.array(z.string()).min(1).describe(
    "0..n setup steps, each `create temp table <name> as ...`, then ONE final SELECT (or WITH ... SELECT). One statement per item, no `;` inside.");
const fileIdSchema = z.string().optional().describe(
    "fileId of the worker's upload. When given, the upload is available as temp table `inputs`.");

class McpRegister {

    public getSchema(mcpServer: McpServer): void {
        mcpServer.registerTool("get_schema", {
            title: "Get TecDoc schema",
            description: "List every table and view in the TecDoc DuckDB with columns, types and estimated row counts, plus the TecDoc notes (join keys, required filters, column meanings). Call this first, once per conversation."
        }, mcpTools.getSchema);
    }

    public inspectTable(mcpServer: McpServer): void {
        mcpServer.registerTool("inspect_table", {
            title: "Inspect table",
            description: "Columns and a few sample rows of one table or view. Use it before joining a table whose values you haven't seen.",
            inputSchema: {
                table: z.string().describe("Exact table or view name from get_schema, e.g. t203"),
                sampleRows: z.number().int().min(1).max(20).optional().describe("Default 5")
            }
        }, mcpTools.inspectTable);
    }

    public inspectUploadedFile(mcpServer: McpServer): void {
        mcpServer.registerTool("inspect_uploaded_file", {
            title: "Inspect uploaded file",
            description: "Columns, row count and sample rows of the worker's uploaded file. In SQL it is the temp table `inputs`. For .txt uploads the columns are `input` (raw value) and `key` (uppercased, only A-Z0-9, matches t203.ref_norm). For .csv/.xlsx the columns come from the header row, all as text.",
            inputSchema: {
                fileId: z.string().describe("fileId of the upload")
            }
        }, mcpTools.inspectUploadedFile);
    }

    public executeSql(mcpServer: McpServer): void {
        mcpServer.registerTool("execute_sql", {
            title: "Execute exploratory SQL",
            description: "Run read-only DuckDB SQL and get up to `limit` rows back, to explore and to verify a query before create_result. Each call is a NEW session: temp tables do not survive between calls, so resend every setup step each time. Queries over 60s are cancelled: test on a few inputs first (e.g. `where input in ('...','...')`).",
            inputSchema: {
                statements: statementsSchema,
                fileId: fileIdSchema,
                limit: z.number().int().min(1).max(500).optional().describe("Max rows returned, default 100")
            }
        }, mcpTools.executeSql);
    }

    public createResult(mcpServer: McpServer): void {
        mcpServer.registerTool("create_result", {
            title: "Create result file",
            description: "Run the verified query on the full data with no row limit and write the result to a downloadable file. Same statements as execute_sql. Use only after the query worked with execute_sql. Returns a jobId for get_result.",
            inputSchema: {
                statements: statementsSchema,
                fileId: fileIdSchema,
                format: z.enum(["csv", "parquet", "xlsx"]).optional().describe("Default csv. xlsx is limited to ~1M rows.")
            }
        }, mcpTools.createResult);
    }

    public getResult(mcpServer: McpServer): void {
        mcpServer.registerTool("get_result", {
            title: "Get result",
            description: "Status of a create_result job. Waits up to 25s. When done: a preview (first 50 rows) and downloadUrl to give the worker. If still running, call again. If failed: read the error, fix the SQL with execute_sql, and create a new result.",
            inputSchema: {
                jobId: z.string()
            }
        }, mcpTools.getResult);
    }

    public createImageZip(mcpServer: McpServer): void {
        mcpServer.registerTool("create_image_zip", {
            title: "Create image zip",
            description: "Article images for a list of OE numbers, renamed to the company's own numbers, as one zip. Input: either `rows` (up to 1000, typed in chat) or `fileId` of an upload (.csv/.xlsx with a header row and 3 columns in this order: oe | company oem | dlnr). dlnr is the TecDoc brand NUMBER (e.g. 101 for febi): if the worker gives a brand name, look it up in the brands table with execute_sql first. Per row the article is found in brand dlnr: first where the oe is the article number itself, otherwise where the oe is an OE reference of that brand. All pictures of the article are included in TecDoc order: COMPANYOEM.jpg (main image), COMPANYOEM_2.jpg, ... The zip contains report.csv with a status per row. Returns a jobId for get_image_zip.",
            inputSchema: {
                rows: z.array(z.object({
                    oe: z.string().describe("OE number or the brand's own article number"),
                    companyOem: z.string().describe("Company number: the images are named after it"),
                    dlnr: z.union([z.number().int(), z.string()]).describe("TecDoc brand number, e.g. 101")
                })).max(1000).optional().describe("Rows typed in chat. Use this or fileId."),
                fileId: z.string().optional().describe("fileId of an uploaded .csv/.xlsx. Use this or rows.")
            }
        }, mcpTools.createImageZip);
    }

    public getImageZip(mcpServer: McpServer): void {
        mcpServer.registerTool("get_image_zip", {
            title: "Get image zip",
            description: "Status of a create_image_zip job. Waits up to 25s. When done: counts per status (ok, partial, no article, no images in tecdoc, no files on disk, invalid row), a preview of the report and the downloadUrl to give the worker. If still running, call again.",
            inputSchema: {
                jobId: z.string()
            }
        }, mcpTools.getImageZip);
    }

    public registerAll(mcpServer: McpServer): void {
        this.createImageZip(mcpServer);
        this.getImageZip(mcpServer);
        this.getSchema(mcpServer);
        this.inspectTable(mcpServer);
        this.inspectUploadedFile(mcpServer);
        this.executeSql(mcpServer);
        this.createResult(mcpServer);
        this.getResult(mcpServer);
    }

}

export const mcpRegister = new McpRegister();