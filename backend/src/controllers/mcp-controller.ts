import express, { Request, Response } from "express";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp";
import { tecdocMcpServer } from "../mcp/mcp-server";

class McpController {

    public router = express.Router();

    public constructor() {
        this.router.post("/mcp", this.handleMcp);
        this.router.get("/mcp", this.methodNotAllowed);
        this.router.delete("/mcp", this.methodNotAllowed);
    }

    // stateless: a new server + transport per request (state lives in the services):
    private async handleMcp(req: Request, res: Response): Promise<void> {
        const mcpServer = tecdocMcpServer.create();
        const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
        res.on("close", () => {
            transport.close();
            mcpServer.close();
        });
        await mcpServer.connect(transport);
        await transport.handleRequest(req, res, req.body);
    }

    // stateless mode has no sse stream / sessions to delete:
    private async methodNotAllowed(req: Request, res: Response): Promise<void> {
        res.status(405).json({ jsonrpc: "2.0", error: { code: -32000, message: "Method not allowed." }, id: null });
    }

}

export const mcpController = new McpController();