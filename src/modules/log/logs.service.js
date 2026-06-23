import { db } from "../../DB/index.js"

export const createLog = async (logData) => {
    return await db.collection("logs").insertOne(logData)
}

