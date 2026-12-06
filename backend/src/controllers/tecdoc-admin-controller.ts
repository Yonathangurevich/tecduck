import express, { Request, Response } from "express";
import { timingSafeEqual } from "crypto";
import { ClientError } from "../models/client-error";
import { StatusCode } from "../models/enums";
import { tecdocRefreshService } from "../services/tecdoc-refresh-service";

class TecdocAdminController {

    public router = express.Router();

    public constructor() {
        this.router.get("/api/tecdoc/admin/inventory", this.getInventory);
        this.router.post("/api/tecdoc/admin/refresh", this.startRefresh);
        this.router.get("/api/tecdoc/admin/refresh", this.getRefreshStatus);
    }

    // which tables the delivery has, which are loaded, which are missing or need a layout:
    private async getInventory(req: Request, res: Response): Promise<void> {
        verifyAdminKey(req);
        const inventory = await tecdocRefreshService.inventory();
        res.json(inventory);
    }

    // rebuild everything from the delivery, keep one backup. ?force=true accepts big row drops.
    private async startRefresh(req: Request, res: Response): Promise<void> {
        verifyAdminKey(req);
        const force = req.query.force === "true";
        const status = tecdocRefreshService.start(force);
        res.status(202).json(status);
    }

    // progress: step, tables loaded so far, warnings, error:
    private async getRefreshStatus(req: Request, res: Response): Promise<void> {
        verifyAdminKey(req);
        res.json(tecdocRefreshService.getStatus());
    }

}

// separate key: the llm backend has TECDOC_API_KEY, but must not be able to rebuild the database
function verifyAdminKey(req: Request): void {
    const expected = process.env.TECDOC_ADMIN_KEY;
    const given = req.header("x-admin-key") ?? "";
    if (!expected || given.length !== expected.length || !timingSafeEqual(Buffer.from(given), Buffer.from(expected))) {
        throw new ClientError(StatusCode.Unauthorized, "Invalid admin key.");
    }
}

export const tecdocAdminController = new TecdocAdminController();