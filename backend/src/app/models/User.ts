import { MongodbModel } from '@/core/databases';
import { ObjectId } from 'mongodb';
export interface IUser {
  _id: ObjectId
  name: string
  email: string
  phone?: string
  gender?: 'male' | 'female'
  isActivate: boolean
  isActive: boolean
  password: string
  position: 'normal' | 'admin' | 'author' | 'root'
  address?: {
    township: string
    street: string
  }
  createdAt: Date
  updatedAt?: Date
  deletedAt?: Date
}

export default class User extends MongodbModel {
  // constructor(record: IAuthorFields) {
  //   super(record);
  // }
  hello() {
  }
}
