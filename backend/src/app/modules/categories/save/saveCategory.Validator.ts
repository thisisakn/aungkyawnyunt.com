import { ObjectId } from 'mongodb';

import Category from '@/app/models/Category';

import Validator from '@/core/validators';
export class saveCategoryValidator extends Validator {
  async validate(input: any) {
    const { req: { body: { _id, name, description } } } = input;

    this.input(name, 'name')
      .required('name is required')
      .custom(async () => {
        if (typeof name !== 'string' || !name.trim()) {
          return true;
        }

        const escapedName = name.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const nameFilter = { name: new RegExp(`^${escapedName}$`, 'i') };
        const query = _id
          ? { $and: [nameFilter, { _id: { $ne: new ObjectId(_id) } }] }
          : nameFilter;
        const categories = await (new Category()).aggregate([
          { $match: query },
          { $limit: 1 },
        ]);
        return categories.length === 0;
      }, 'Category name already exists');

    this.input(description, 'description')
      .required('description is required')
      .minLength(6, 'description should be at lease 6 characters')

    const result = await this.isValidate();

    if (!result) {
      console.error('category validation=>',this.message())
      throw {
        code: 400,
        // msg: this.message()
        msg:"Something is wrong"
      }
    }
    return this;
  }
}
