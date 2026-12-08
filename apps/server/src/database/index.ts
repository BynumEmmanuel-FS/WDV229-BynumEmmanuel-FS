import * as mongo from "mongodb";

export const client = new mongo.MongoClient(
  `mongodb+srv://${process.env.MONGO_USERNAME}:${process.env.MONGO_PASSWORD}@wdv229.qbanbqj.mongodb.net/`,
);
