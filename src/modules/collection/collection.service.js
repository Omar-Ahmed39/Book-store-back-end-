import { db } from "../../DB/index.js";

export const createBooksCollection = async () =>{
    return await db.createCollection("books", {
        validator: {
            $jsonSchema: {
                required: ["title"]
            }
        }
    })
}

export const createAuthor = async (data) =>{
    return await db.collection("authors").insertOne(data)
}


/*
 * 1. Fixed Size: It allocates exactly 1 MB of space for this collection and will never exceed this limit.
 *
 * 2. Automatic Overwrite: It keeps recording logs until the 1 MB is completely full. Once full, adding a new log will automatically overwrite the oldest inserted log to make room for the new one (FIFO).
 *
 * 3. High Performance: It features extremely fast read and write speeds because data is written sequentially in the exact order it was inserted.
 */
export const craeteLogsCollection = async () =>{
    return await db.createCollection("logs",{capped:true , size : 1048576})
}

export const craeteTitleindex = async () =>{
    return await db.collection("books").createIndex({title : 1})
}


