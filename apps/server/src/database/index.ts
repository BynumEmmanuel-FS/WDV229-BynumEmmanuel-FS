import * as mongo from "mongodb";

export const client = new mongo.MongoClient(process.env.MONGO_CONN_URI!);
