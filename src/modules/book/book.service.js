import { db } from "../../DB/index.js";

const Book = db.collection("books")

export const createBook = async (bookData) => {
    return await Book.insertOne(bookData)
}

export const createManyBooks = async (booksData) => {
    return await Book.insertMany(booksData)
}

export const ubdateBook = async (filter, newData) => {
    return await Book.updateOne(filter, { $set: newData })
}

export const getBook = async (filter) => {
    return await Book.findOne(filter)
}


export const getBooks = async (filter) => {
    return await Book.find(filter).toArray()
}

export const aggregate = async (pipeline) => {
    return await Book.aggregate(pipeline).toArray()
}

export const aggregate4 = async () => {
    return await db.collection("logs").aggregate([
        { $lookup: { from: "books", localField: "book_id", foreignField: "_id", as: "book_details", pipeline: [{ $project: { _id: 0, genres: 0 } }] } },
        { $project: { _id: 0, genres: 0, book_id: 0 } }
    ]).toArray()
}

export const deleteBooks = async (filter) => {
    return await Book.deleteMany(filter)
}