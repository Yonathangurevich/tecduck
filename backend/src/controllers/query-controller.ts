import express, { Request, Response } from "express";
import multer from "multer";
import path from "path";
import { ClientError } from "../models/client-error";
import { StatusCode } from "../models/enums";
import { OutputFormat, tecdocJobService } from "../services/free-tecdoc-query-service";
import { jobsDir, uploadFileService } from "../services/upload-file-service";
import { tecdocImageService } from "../services/tecdoc-image-service";

class TecdocJobsController {

    public router = express.Router();

    // uploads stream to disk (not memory), on the same drive as the jobs folder:
    private upload = multer({
        dest: path.join(jobsDir, "_uploads"),
        limits: { fileSize: 500 * 1024 * 1024 }
    });

    public constructor() {
        this.router.post("/api/tecdoc/files", this.upload.single("file"), this.uploadFile);
        this.router.post("/api/tecdoc/jobs", this.upload.single("file"), this.createJob);
        this.router.get("/api/tecdoc/jobs/:id", this.getJob);
        this.router.get("/api/tecdoc/jobs/:id/result", this.downloadResult);
        this.router.post("/api/tecdoc/images", this.upload.single("file"), this.createImageJob);
        this.router.get("/api/tecdoc/images/:id", this.getImageJob);
        this.router.get("/api/tecdoc/images/:id/result", this.downloadImages);
    }

    // multipart: file -> { fileId } (for the llm / mcp flow)
    private async uploadFile(req: Request, res: Response): Promise<void> {
        if (!req.file) throw new ClientError(StatusCode.BadRequest, "Missing file");
        const fileId = await uploadFileService.saveUpload(req.file.path, req.file.originalname);
        res.status(StatusCode.Created).json({ fileId });
    }

    // multipart: file + statements (JSON string) + format
    // or json:   { fileId, statements: [...], format }
    private async createJob(req: Request, res: Response): Promise<void> {
        // file: uploaded now, or uploaded before:
        let fileId: string | undefined = req.body.fileId;
        if (req.file) fileId = await uploadFileService.saveUpload(req.file.path, req.file.originalname);
        // statements: array (json body) or string (multipart):
        let statements = req.body.statements;
        if (typeof statements === "string") {
            try {
                statements = JSON.parse(statements);
            }
            catch {
                throw new ClientError(StatusCode.BadRequest, "statements must be a JSON array of SQL strings");
            }
        }
        // create job:
        const format = (req.body.format || "csv") as OutputFormat;
        const job = await tecdocJobService.createJob(fileId, statements, format);
        // 202: accepted, poll for status:
        res.status(202).json(job);
    }

    // status + preview:
    private async getJob(req: Request, res: Response): Promise<void> {
        const id = req.params.id.toString();
        const job = tecdocJobService.getJob(id);
        res.json(job);
    }

    // file download (streamed, any size):
    private async downloadResult(req: Request, res: Response): Promise<void> {
        const id = req.params.id.toString();
        const { filePath, fileName } = tecdocJobService.getResultPath(id);
        res.download(filePath, fileName);
    }


    // multipart: file (csv/xlsx: oe | company oem | dlnr)
    // or json:   { fileId } or { rows: [{ oe, companyOem, dlnr }] }  -> 202 { id }
    private async createImageJob(req: Request, res: Response): Promise<void> {
        let fileId: string | undefined = req.body.fileId;
        if (req.file) fileId = await uploadFileService.saveUpload(req.file.path, req.file.originalname);
        const rows = Array.isArray(req.body.rows) ? req.body.rows : undefined;
        if (!fileId && !rows) throw new ClientError(StatusCode.BadRequest, "Send a file, a fileId or rows");
        const job = await tecdocImageService.createJob({ fileId, rows });
        res.status(202).json(job);
    }

    private async getImageJob(req: Request, res: Response): Promise<void> {
        res.json(tecdocImageService.getJob(req.params.id.toString()));
    }

    // the zip (streamed, any size):
    private async downloadImages(req: Request, res: Response): Promise<void> {
        const { filePath, fileName } = tecdocImageService.getResultPath(req.params.id.toString());
        res.download(filePath, fileName);
    }

}

export const tecdocJobsController = new TecdocJobsController();