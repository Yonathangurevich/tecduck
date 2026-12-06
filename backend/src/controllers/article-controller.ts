import express, {Request, Response, Router} from "express";
import { articleService } from "../services/data-service";

class ArticleController {

    public router: Router = express.Router();

    public constructor() {
        this.router.get("/api/article/:oe", this.getArticlesByOe);
    }

    private async getArticlesByOe(req: Request, res: Response): Promise<void> {
        const oe = req.params.oe.toString();
        const result = await articleService.getArticlesByOe(oe);
        res.json(result);
    }

}

export const articleController = new ArticleController();