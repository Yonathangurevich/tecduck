import cors from "cors";
import express from "express";
import path from "path";
import { saver } from "smart-saver";
import { articleController } from "./controllers/article-controller";
import { tecdocJobsController } from "./controllers/query-controller";
import { errorMiddleware } from "./middleware/error-middleware";
import { loggerMiddleware } from "./middleware/logger-middleware";
import { securityMiddleware } from "./middleware/security-middleware";
import { appConfig } from "./utils/app-config";
import { mcpController } from "./controllers/mcp-controller";
import { tecdocAdminController } from "./controllers/tecdoc-admin-controller";

class App {

    public start(): void {

        // Configure smart-saver - images path:
        saver.config(path.join(__dirname, "assets", "images"));

        // Create our server object:
        const server = express();
        server.set("trust proxy", 1);

        // System middleware:
        securityMiddleware.registerRateLimit(server); // Prevent DoS attacks.
        securityMiddleware.headerProtection(server); // Prevent header attacks.
        server.use(cors()); // Enable CORS.
        server.use(express.json()); // Configure express to create request.body from a given JSON

        // Register "before" middleware:
        server.use(loggerMiddleware.logToConsole);
        server.use(securityMiddleware.skipFor(["/api/tecdoc/", "/mcp"], securityMiddleware.preventXss));
        server.use(["/api/tecdoc", "/mcp"], securityMiddleware.verifyApiKey); // Api key for tecdoc + mcp.

         // Register controllers:
        server.use(articleController.router);
        server.use(tecdocJobsController.router);
        server.use(mcpController.router);
        server.use(tecdocAdminController.router);

        // Register "after" middleware:
        server.use(errorMiddleware.routeNotFound);
        server.use(errorMiddleware.catchAll);

        // Run server:
        server.listen(appConfig.port, () => console.log(`Listening...`));
    }

}

const app = new App();
app.start();

// taskkill /F /IM node.exe
