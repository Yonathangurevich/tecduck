import fs from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import { ClientError } from "../models/client-error";
import { StatusCode } from "../models/enums";

export const jobsDir = process.env.JOBS_DIR || "E:/tecdoc/jobs";

const allowedExtensions = [".txt", ".csv", ".xlsx"];

class UploadFileService {

    private readonly filesDir = path.join(jobsDir, "files");

    // move a multer temp file into files/<fileId>/input.<ext> and return the fileId:
    public async saveUpload(tempPath: string, originalName: string): Promise<string> {
        // validate extension:
        const ext = path.extname(originalName).toLowerCase();
        if (!allowedExtensions.includes(ext)) {
            await fs.rm(tempPath, { force: true });
            throw new ClientError(StatusCode.BadRequest, "Upload a .txt, .csv or .xlsx file");
        }
        // file folder:
        const fileId = randomUUID();
        const fileDir = path.join(this.filesDir, fileId);
        await fs.mkdir(fileDir, { recursive: true });
        // move (same drive as jobsDir, so rename works):
        await fs.rename(tempPath, path.join(fileDir, "input" + ext));
        return fileId;
    }

    // resolve a fileId to its path on disk:
    public async getFilePath(fileId: string): Promise<string> {
        // uuids only, so nobody can pass "../../":
        if (!/^[0-9a-f-]{36}$/i.test(fileId)) {
            throw new ClientError(StatusCode.BadRequest, "Invalid fileId");
        }
        // find input.<ext>:
        const fileDir = path.join(this.filesDir, fileId);
        const names = await fs.readdir(fileDir).catch(() => [] as string[]);
        const input = names.find(name => name.startsWith("input."));
        if (!input) throw new ClientError(StatusCode.NotFound, "File not found");
        return path.join(fileDir, input);
    }
}

export const uploadFileService = new UploadFileService();