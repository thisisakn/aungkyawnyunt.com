import { MongodbModel } from '@/core/databases/mongodbModel';

export interface ICategory {
  _id?: string
  name: string,
  image: string,
  description: string,
  meta: string,
  parent_id: number,
  created_at: Date,
  updated_at: Date,
  deleted_at: Date
}

export default class Category extends MongodbModel {
  // constructor(record: ICategory) {
  //   super(record);
  // }
}