import { ArticleModel } from "../models/article-model";
import { dal } from "../utils/dal";

class ArticleService {
    
    public async getArticlesByOe(oeNumber: string): Promise<ArticleModel[]> {
        // sql:
        const sql = "select brand_no, art_no, ref_no from t203 where ref_norm = ? and delete_flag = 0 limit 50;";
        const values = [oeNumber];
        // execution:
        const articles = await dal.execute(sql, values) as ArticleModel[];
        return articles;
    }

}

export const articleService = new ArticleService();
