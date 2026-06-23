import { MongoClient } from "mongodb";

const client = new MongoClient("mongodb://localhost:27017")

export const db = client.db("book_store")

export function connectDB() {
    client.connect()
        .then(() => {
            console.log("DB connected successfully");
        })
        .catch(() => {
            console.log("failed to connect DB");
        })
}