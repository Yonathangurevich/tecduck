// npm i archiver @types/archiver
import fs from "fs";
import fsp from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import archiver from "archiver";
import { ClientError } from "../models/client-error";
import { StatusCode } from "../models/enums";
import { tecdocSqlService } from "./tecdoc-sql-service";
import { jobsDir, uploadFileService } from "./upload-file-service";

// photo archive: <root>/<brand_no as 4 digits>/<doc_name>.<ext>
const picRoot = process.env.TECDOC_PIC_ROOT || "M:/PIC";

// t014 picture types: 1 bmp, 3 jpg, 5 jpg(2), 6 png, 9 jpg(3). skipped: 2 pdf, 4 url, 7 gif, 8 360°
const pictureTypes = [1, 3, 5, 6, 9];

export interface ImageRequestRow {
    oe: string;
    companyOem: string;
    dlnr: number | string;
}

// rows sent inline (mcp / json) are capped; bigger lists go as a file:
const maxInlineRows = 1000;

export type ImageJobStatus = "queued" | "running" | "done" | "failed";

interface ImageRow {
    row_no: number;
    oe: string;
    company_oem: string;
    dlnr: number | null;
    art_no: string | null;
    matched_by: string | null;
    sort_no: number | null;
    doc_name: string | null;
}

interface ReportRow {
    row: number;
    oe: string;
    companyOem: string;
    dlnr: string;
    articles: string;
    matchedBy: string;
    images: number;
    missingOnDisk: number;
    status: "ok" | "partial" | "no article" | "no images in tecdoc" | "no files on disk" | "invalid row";
    files: string;
}

interface ImageJobModel {
    id: string;
    status: ImageJobStatus;
    fileId: string;
    inputRows?: number;
    rowsWithImages?: number;
    imagesZipped?: number;
    summary?: Record<string, number>;
    preview?: ReportRow[];
    outputPath?: string;
    error?: string;
    createdAt: Date;
    finishedAt?: Date;
}

class TecdocImageService {

    private jobs = new Map<string, ImageJobModel>();
    private queue: Promise<void> = Promise.resolve();

    // input: fileId (csv/xlsx with 3 columns in this order: oe | company oem | dlnr, header row required)
    //        or rows inline. rows are written to a csv upload, so both run the same code.
    public async createJob(input: { fileId?: string; rows?: ImageRequestRow[] }) {
        let fileId = input.fileId;
        if (input.rows?.length) {
            fileId = await this.saveRows(input.rows);
        }
        if (!fileId) {
            throw new ClientError(StatusCode.BadRequest, "Send a fileId or rows: [{ oe, companyOem, dlnr }]");
        }
        // throw now if the file doesn't exist:
        await uploadFileService.getFilePath(fileId);
        const job: ImageJobModel = { id: randomUUID(), status: "queued", fileId, createdAt: new Date() };
        this.jobs.set(job.id, job);
        this.queue = this.queue.then(() => this.run(job));
        return this.toResponse(job);
    }

    public getJob(id: string) {
        return this.toResponse(this.getOrThrow(id));
    }

    public getResultPath(id: string): { filePath: string, fileName: string } {
        const job = this.getOrThrow(id);
        if (job.status !== "done" || !job.outputPath) {
            throw new ClientError(StatusCode.BadRequest, `Job is ${job.status}, result not ready`);
        }
        return { filePath: job.outputPath, fileName: `images-${id}.zip` };
    }

    // inline rows -> csv -> regular upload (fileId):
    private async saveRows(rows: ImageRequestRow[]): Promise<string> {
        if (rows.length > maxInlineRows) {
            throw new ClientError(StatusCode.BadRequest, `Max ${maxInlineRows} rows inline, upload a file for more`);
        }
        const cell = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
        const csv = ["oe,company_oem,dlnr", ...rows.map(r => [r.oe, r.companyOem, r.dlnr].map(cell).join(","))].join("\n");
        const tempDir = path.join(jobsDir, "_uploads");
        await fsp.mkdir(tempDir, { recursive: true });
        const tempPath = path.join(tempDir, randomUUID());
        await fsp.writeFile(tempPath, csv, "utf8");
        return uploadFileService.saveUpload(tempPath, "rows.csv");
    }

    private async run(job: ImageJobModel): Promise<void> {
        job.status = "running";
        try {
            // 1. sql: input rows -> articles -> all pictures, in TecDoc order:
            const rows = await this.findImages(job.fileId);

            // 2. one zip: images named after the company oem + report.csv:
            const jobDir = path.join(jobsDir, "results", job.id);
            await fsp.mkdir(jobDir, { recursive: true });
            const outputPath = path.join(jobDir, "images.zip");
            const report = await this.writeZip(rows, outputPath);

            // 3. summary for the llm / ui:
            job.inputRows = report.length;
            job.rowsWithImages = report.filter(r => r.images - r.missingOnDisk > 0).length;
            job.imagesZipped = report.reduce((sum, r) => sum + r.images - r.missingOnDisk, 0);
            job.summary = {};
            for (const r of report) job.summary[r.status] = (job.summary[r.status] ?? 0) + 1;
            job.preview = report.slice(0, 50);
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

    private async findImages(fileId: string): Promise<ImageRow[]> {
        return tecdocSqlService.withSession(fileId, async connection => {
            // the user's own headers: take the first 3 columns by position
            const described = await connection.runAndReadAll("select column_name from (describe inputs)");
            const cols = described.getRowObjectsJS().map(r => `"${String(r.column_name).replace(/"/g, '""')}"`);
            if (cols.length < 3) {
                throw new ClientError(StatusCode.BadRequest, "Upload a .csv or .xlsx with 3 columns: oe | company oem | dlnr");
            }
            const [oe, companyOem, dlnr] = cols;
            const norm = (sql: string) => `regexp_replace(upper(trim(${sql})), '[^A-Z0-9]', '', 'g')`;

            const steps = [
                // input rows, numbered:
                `create temp table req as
                 select row_number() over () as row_no,
                        trim(${oe}) as oe, trim(${companyOem}) as company_oem,
                        try_cast(trim(${dlnr}) as bigint) as dlnr, ${norm(oe)} as oe_norm
                 from inputs
                 where coalesce(trim(${oe}), '') <> '' or coalesce(trim(${companyOem}), '') <> ''`,
                // 1st choice: the oe IS the article number of that brand:
                `create temp table art_direct as
                 select distinct r.row_no, a.art_no, 'article number' as matched_by
                 from req r
                 join t200 a on a.brand_no = r.dlnr and ${norm("a.art_no")} = r.oe_norm
                 where coalesce(a.delete_flag, 0) = 0`,
                // 2nd choice: the oe is an OE reference of that brand's article:
                `create temp table art_ref as
                 select distinct r.row_no, x.art_no, 'oe reference' as matched_by
                 from req r
                 join t203 x on x.ref_norm = r.oe_norm and x.brand_no = r.dlnr
                 where coalesce(x.delete_flag, 0) = 0
                   and r.row_no not in (select row_no from art_direct)`,
                `create temp table arts as select * from art_direct union all select * from art_ref`,
                // one t231 row per picture (it has one row per language, 255 = universal):
                `create temp table pics as
                 select brand_no, doc_no, doc_type, doc_name
                 from t231
                 where doc_type in (${pictureTypes.join(",")}) and doc_name is not null
                   and brand_no in (select distinct dlnr from req)
                 qualify row_number() over (partition by brand_no, doc_no, doc_type order by (lang_no = 255) desc, lang_no) = 1`
            ];
            for (const sql of steps) await connection.run(sql);

            const result = await connection.runAndReadAll(`
                select r.row_no, r.oe, r.company_oem, r.dlnr, a.art_no, a.matched_by, l.sort_no, p.doc_name
                from req r
                left join arts a on a.row_no = r.row_no
                left join t232 l on l.brand_no = r.dlnr and l.art_no = a.art_no and coalesce(l.delete_flag, 0) = 0
                left join pics p on p.brand_no = l.brand_no and p.doc_no = l.doc_no and p.doc_type = l.doc_type
                order by r.row_no, a.matched_by, a.art_no, l.sort_no nulls last`);
            return result.getRowObjectsJS().map(r => ({
                row_no: Number(r.row_no),
                oe: String(r.oe ?? ""),
                company_oem: String(r.company_oem ?? ""),
                dlnr: r.dlnr === null ? null : Number(r.dlnr),
                art_no: r.art_no === null ? null : String(r.art_no),
                matched_by: r.matched_by === null ? null : String(r.matched_by),
                sort_no: r.sort_no === null ? null : Number(r.sort_no),
                doc_name: r.doc_name === null ? null : String(r.doc_name)
            }));
        });
    }

    private async writeZip(rows: ImageRow[], outputPath: string): Promise<ReportRow[]> {
        const output = fs.createWriteStream(outputPath);
        const archive = archiver("zip", { zlib: { level: 0 } }); // jpg/png are already compressed
        const done = new Promise<void>((resolve, reject) => {
            output.on("close", resolve);
            archive.on("error", reject);
        });
        archive.pipe(output);

        // group sql rows per input row:
        const byRow = new Map<number, ImageRow[]>();
        for (const r of rows) {
            if (!byRow.has(r.row_no)) byRow.set(r.row_no, []);
            byRow.get(r.row_no)!.push(r);
        }

        const usedNames = new Map<string, number>(); // same company oem twice -> keep counting
        const report: ReportRow[] = [];

        for (const [rowNo, group] of byRow) {
            const first = group[0];
            const articles = [...new Set(group.filter(g => g.art_no).map(g => g.art_no!))];
            const base: Omit<ReportRow, "images" | "missingOnDisk" | "status" | "files"> = {
                row: rowNo, oe: first.oe, companyOem: first.company_oem, dlnr: first.dlnr?.toString() ?? "",
                articles: articles.join(" / "), matchedBy: first.matched_by ?? ""
            };

            if (!first.oe || !first.company_oem || first.dlnr === null) {
                report.push({ ...base, images: 0, missingOnDisk: 0, status: "invalid row", files: "" });
                continue;
            }
            if (articles.length === 0) {
                report.push({ ...base, images: 0, missingOnDisk: 0, status: "no article", files: "" });
                continue;
            }

            // each picture once, even when several articles share it:
            const docNames = [...new Set(group.filter(g => g.doc_name).map(g => g.doc_name!))];
            if (docNames.length === 0) {
                report.push({ ...base, images: 0, missingOnDisk: 0, status: "no images in tecdoc", files: "" });
                continue;
            }

            const index = await this.brandIndex(first.dlnr);
            const safeName = first.company_oem.replace(/[\\/:*?"<>|\s]+/g, "-");
            const files: string[] = [];
            let missing = 0;
            for (const docName of docNames) {
                const fileName = index.get(docName.toUpperCase());
                if (!fileName) { missing++; continue; }
                const n = (usedNames.get(safeName) ?? 0) + 1;
                usedNames.set(safeName, n);
                const zipName = `${n === 1 ? safeName : `${safeName}_${n}`}${path.extname(fileName).toLowerCase()}`;
                archive.file(path.join(this.brandDir(first.dlnr), fileName), { name: zipName });
                files.push(zipName);
            }
            report.push({
                ...base, images: docNames.length, missingOnDisk: missing, files: files.join(" "),
                status: files.length === 0 ? "no files on disk" : missing > 0 ? "partial" : "ok"
            });
        }

        archive.append("\uFEFF" + this.toCsv(report), { name: "report.csv" }); // bom: excel opens hebrew correctly
        await archive.finalize();
        await done;
        return report;
    }

    // file names of one brand folder: "DOC_NAME" (upper, no extension) -> real file name.
    // tecdoc file names are case-insensitive. cached per job run.
    private indexCache = new Map<number, Map<string, string>>();
    private async brandIndex(brandNo: number): Promise<Map<string, string>> {
        if (this.indexCache.has(brandNo)) return this.indexCache.get(brandNo)!;
        const index = new Map<string, string>();
        const names = await fsp.readdir(this.brandDir(brandNo)).catch(() => [] as string[]);
        for (const name of names) {
            const ext = path.extname(name);
            if (!ext) continue;
            index.set(name.slice(0, -ext.length).toUpperCase(), name);
        }
        this.indexCache.set(brandNo, index);
        setTimeout(() => this.indexCache.delete(brandNo), 10 * 60_000); // refresh after the next photo download
        return index;
    }

    private brandDir(brandNo: number): string {
        return path.join(picRoot, String(brandNo).padStart(4, "0"));
    }

    private toCsv(rows: ReportRow[]): string {
        const headers = ["row", "oe", "companyOem", "dlnr", "articles", "matchedBy", "images", "missingOnDisk", "status", "files"] as const;
        const cell = (v: unknown) => /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v);
        return [headers.join(","), ...rows.map(r => headers.map(h => cell(r[h])).join(","))].join("\r\n");
    }

    private getOrThrow(id: string): ImageJobModel {
        const job = this.jobs.get(id);
        if (!job) throw new ClientError(StatusCode.NotFound, "Image job not found");
        return job;
    }

    private toResponse(job: ImageJobModel) {
        const { outputPath, ...rest } = job;
        return rest;
    }
}

export const tecdocImageService = new TecdocImageService();