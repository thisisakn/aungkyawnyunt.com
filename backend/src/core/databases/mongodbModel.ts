import { MongoClient, Db, Collection, ObjectId } from 'mongodb';

import { MONGO_CONFIG } from '@/config';
const { SVR_URL, DB_NAME } = MONGO_CONFIG;

type TSchema<T> = { [K in keyof T]: T[K] };
type TId = { _id: string }
const DB = (async function connectDb() {
  console.log('connecting to ', SVR_URL)

  const config = {
    serverSelectionTimeoutMS: 5000,
  }
  try {
    const client: MongoClient = new MongoClient(SVR_URL, config);

    await client.connect();

    const db: Db = client.db(DB_NAME);
    console.log('DB Successfully Connected!');
    return db;
  }
  catch (error) {
    console.log(error)
    console.error('Please take a check mongodb connection string');
  }
})();

async function getCollection(collectionName: string): Promise<Collection> {
  return new Promise(async (resolve, reject) => {
    DB
      .then((db) => {
        const doc: Collection = (db as Db).collection(collectionName);
        resolve(doc)
      })
      .catch(e => {
        console.error('e=>', e);
      })
  });
}

export class MongodbModel {
  [index: string]: any;
  // $record: T
  // constructor(record: T) {
  //   this.$record = record;
  // }

  async save<T>(data: TSchema<T> | undefined = undefined) {
    const doc: Collection = await getCollection(this.constructor.name)
    // if (data === undefined) {
    //   const record = await doc.insertOne(this['$record'] as TSchema<T>);
    //   return { ...data, _id: record.insertedId };
    // }
    // else {
    //   const record = await doc.insertOne(data as TSchema<T>);
    //   return { ...data, _id: record.insertedId };
    // }
    const created_at:Date = new Date();
    const record = await doc.insertOne({ ...data, created_at });
    return { ...data, _id: record.insertedId };
  }

  async findById(_id: ObjectId) {
    const doc: Collection = await getCollection(this.constructor.name);
    return doc.find({ '_id': new ObjectId(_id) }).toArray();
  }

  async findOneById(_id: ObjectId) {
    const doc: Collection = await getCollection(this.constructor.name);
    const result: any[] = await doc.find({ '_id': new ObjectId(_id) }).toArray();
    if (result.length === 0) {
      return null;
    }
    else {
      return result[0]
    }

  }

  async find(query: any) {
    const doc: Collection = await getCollection(this.constructor.name);
    const result: any[] = await doc.find(query).toArray();
    if (result.length === 0) {
      return null;
    }
    else {
      return result[0]
    }

  }

  async update<T>(data: TSchema<T>, _id: ObjectId) {
    const doc: Collection = await getCollection(this.constructor.name)
    const options = { upsert: false };
    const updated_at = new Date();
    await doc.updateOne({ "_id": new ObjectId(_id) }, { $set: {...data,updated_at} }, options);
    return { ...data, _id };
  }

  async getAll(query: any) {
    const doc: Collection = await getCollection(this.constructor.name)
    const result = await doc.find({}).toArray();
    return result;
  }

  async aggregate(query: any) {
    const doc: Collection = await getCollection(this.constructor.name)
    const result = await doc.aggregate(query).toArray();
    return result;
  }
}
