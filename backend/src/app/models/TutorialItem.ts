import { ObjectId } from 'mongodb';
import { MongodbModel } from '@/core/databases/mongodbModel';

export interface ITutorialItem {
  _id?: string
  title: string
  status: number
  metaTag: string
  intro: string
  description: string
  articleDetails: { articleDetailId: ObjectId }[]
  categories?: { categoryId: ObjectId }[]
  createdAt: Date
  updatedAt?: Date
  deletedAt?: Date
}

export default class TutorialItem extends MongodbModel {

}