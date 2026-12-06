import { McpServer } from "@modelcontextprotocol/sdk/server/mcp";
import { mcpRegister } from "./mcp-register";

const instructions = `TecDoc auto-parts catalogue in DuckDB (read-only). Workflow:
1. get_schema once. Follow its notes: they define the join keys and required filters.
2. If the worker uploaded a file: inspect_uploaded_file. It is the temp table \`inputs\`.
3. inspect_table for any table you will join and haven't seen yet.
4. Build the query step by step with execute_sql on a few inputs, fix errors, check the rows make sense.
5. create_result with the full query, then get_result until done.
6. Answer the worker from the preview and give the downloadUrl.
Never guess column names: take them from get_schema / inspect_table.`;

class TecdocMcpServer {

    public create(): McpServer {

        const mcpServer = new McpServer({
            name: "tecdoc-duckdb-mcp-server",
            version: "1.0.0"
        }, { instructions });

        // Register tools:
        mcpRegister.registerAll(mcpServer);

        return mcpServer;
    }

}

export const tecdocMcpServer = new TecdocMcpServer();