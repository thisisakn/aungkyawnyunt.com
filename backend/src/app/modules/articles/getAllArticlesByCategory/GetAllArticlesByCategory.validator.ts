import { ObjectId } from 'mongodb';
import Validator from '@/core/validators';
import Article, { IArticle } from '@/app/models/Article';
import Category, { ICategory } from '@/app/models/Category';
export class GetAllArticlesByCategoryValidator extends Validator {
  async validate(input: any) {
    const { req: { body: { categoryName } } } = input;

    this.input(categoryName, 'categoryName')
      .minLength(2, 'Title should be at lease 3 characters')
      .required()
      .custom(async () => {
        let query: any[] = [];
        if (categoryName) {
          query = [
            {
              $match: {
                name: { $regex: new RegExp(`^${categoryName}$`, 'i') }
              }
            }
          ]
        }
        else {
          return false;
        }
        const category: any[] = await (new Category()).aggregate(query)
        return category.length !== 0;
      }, 'Category does not exist.')


    const result = await this.isValidate();

    if (!result) {
      throw {
        code: 400,
        msg: this.message()
      }
    }
    return this;
  }
}
