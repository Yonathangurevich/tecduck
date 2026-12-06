import { Express, NextFunction, Request, RequestHandler, Response } from "express";
import expressRateLimit from "express-rate-limit";
import helmet from "helmet";
import striptags from "striptags";
import { ClientError } from "../models/client-error";
import { StatusCode } from "../models/enums";
import { cyber } from "../utils/cyber";
import { timingSafeEqual } from "crypto";
import { appConfig } from "../utils/app-config";

class SecurityMiddleware {

    // Verify logged-in:
    public verifyLoggedIn(request: Request, response: Response, next: NextFunction): void {

        // Extract token: 
        const authorization = request.headers.authorization; // "Bearer the-token..."
        const token = authorization?.substring(7);

        // If token is legal:
        if (cyber.verifyToken(token!)) {
            next();
        }
        else {
            const err = new ClientError(StatusCode.Unauthorized, "You are not logged in.");
            next(err); // Go to catchAll middleware.
        }
    }

    // Verify admin:
    public verifyAdmin(request: Request, response: Response, next: NextFunction): void {

        // Extract token: 
        const authorization = request.headers.authorization; // "Bearer the-token..."
        const token = authorization?.substring(7);

        // If token is legal and user is admin:
        if (cyber.verifyAdmin(token!)) {
            next();
        }
        else {
            const err = new ClientError(StatusCode.Forbidden, "You are not authorized.");
            next(err); // Go to catchAll middleware.
        }
    }

    // Prevent XSS attack:
    public preventXss(request: Request, response: Response, next: NextFunction): void {

        // Run on body object:
        for (const prop in request.body) {

            // Take prop value: 
            const value = request.body[prop];

            // If string: 
            if (typeof value === "string") {

                // Remove tags:
                request.body[prop] = striptags(value);
            }
        }

        // Continue:
        next();
    }

    // Prevent DoS attack:
    public registerRateLimit(server: Express): void {

        // General rate-limit:
        server.use(expressRateLimit({
            windowMs: 1000, // Time window in milliseconds.
            limit: 30, // How many requests allowed in that window.
        }));

    }

    // Use helmet to protect header attacks: 
    public headerProtection(server: Express): void {
        server.use(helmet({
            crossOriginResourcePolicy: { policy: "same-site" } // Enable CORS on images.
        }));
    }

    public skipFor(prefixes: string[], middleware: RequestHandler): RequestHandler {
        return (request: Request, response: Response, next: NextFunction) => {
            if (prefixes.some(prefix => request.path.startsWith(prefix))) return next();
            middleware(request, response, next);
        };
    }

        // Verify api key (tecdoc routes + mcp):
    public verifyApiKey(request: Request, response: Response, next: NextFunction): void {

        // Result downloads: the jobId (random uuid) acts as the key, so the link opens in a browser:
        if (request.method === "GET" && request.path.endsWith("/result")) return next();

        // Take keys:
        const expected = appConfig.tecdocApiKey;
        const given = request.header("x-api-key") ?? "";

        // Compare in constant time (no key configured = nobody gets in):
        if (expected && given.length === expected.length && timingSafeEqual(Buffer.from(given), Buffer.from(expected))) {
            next();
        }
        else {
            const err = new ClientError(StatusCode.Unauthorized, "Invalid API key.");
            next(err); // Go to catchAll middleware.
        }
    }

}

export const securityMiddleware = new SecurityMiddleware();
