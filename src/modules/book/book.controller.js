import { Router } from 'express';
import { aggregate, aggregate4, createBook, createManyBooks, deleteBooks, getBook, getBooks, ubdateBook } from './book.service.js';


const routes = Router();

routes.post('/', async (req, res, next) => {
    try {
        const CreatedBook = await createBook(req.body)
        if (!CreatedBook) {
            throw new Error("Failed to create book", { cause: 400 });
        }
        return res.status(201).json(CreatedBook)
    } catch (error) {
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
});

routes.post('/batch', async (req, res, next) => {
    try {
        const CreatedBooks = await createManyBooks(req.body)
        if (!CreatedBooks) {
            throw new Error("Failed to create books", { cause: 400 });
        }
        return res.status(201).json(CreatedBooks)
    } catch (error) {
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
});

routes.patch('/Future', async (req, res, next) => {

    try {
        const updatedBook = await ubdateBook({ title: "Future" }, req.body)
        if (!updatedBook) {
            throw new Error("Failed to update book", { cause: 400 });
        }
        return res.status(201).json(updatedBook)
    } catch (error) {
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
});

routes.get('/', async (req, res, next) => {

    try {
        const title = req.query.title
        const book = await getBook({ title: title })
        if (!book) {
            throw new Error("Book not found.", { cause: 404 });
        }
        return res.status(200).json(book)
    } catch (error) {
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
});

routes.get('/year', async (req, res, next) => {

    try {
        const from = req.query.from
        const to = req.query.to
        const books = await getBooks({ year: { $gte: Number(from), $lte: Number(to) } })
        if (books.length == 0) {
            throw new Error("There are no books in this time period.", { cause: 404 });
        }
        return res.status(200).json(books)
    } catch (error) {
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
});


routes.get('/genre', async (req, res, next) => {

    try {
        const genre = req.query.genre
        const books = await getBooks({ genres: genre })
        if (books.length == 0) {
            throw new Error("There are no books in this genre.", { cause: 404 });
        }
        return res.status(200).json(books)
    } catch (error) {
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
});


routes.get('/skip_limit', async (req, res, next) => {

    try {
        const books = await aggregate([
            { $sort: { year: -1 } },
            { $skip: 2 },
            { $limit: 3 }
        ])
        if (books.length == 0) {
            throw new Error("There are no books.", { cause: 404 });
        }
        return res.status(200).json(books)
    } catch (error) {
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
});


routes.get('/year-integer', async (req, res, next) => {

    try {
        const books = await getBooks({ year: { $type: "int" } })
        if (books.length == 0) {
            throw new Error("There are no books.", { cause: 404 });
        }
        return res.status(200).json(books)
    } catch (error) {
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
});

routes.get('/exclude-genres', async (req, res, next) => {

    try {
        const books = await getBooks({ genres: { $nin: ["Horror", "Science Fiction"] } })
        if (books.length == 0) {
            throw new Error("There are no books.", { cause: 404 });
        }
        return res.status(200).json(books)
    } catch (error) {
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
});

routes.delete('/year-before', async (req, res, next) => {
    try {
        const year = req.query.year

        const deletedBooks = await deleteBooks({ year: { $lt: Number(year) } })
        if (!deletedBooks) {
            throw new Error("There are wrong.", { cause: 400 });
        }
        return res.status(200).json(deletedBooks)
    } catch (error) {
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
});


routes.get('/aggregate1', async (req, res, next) => {

    try {
        const books = await aggregate([
            { $sort: { year: -1 } },
            { $match: { year: { $gt: 2000 } } }
        ])
        if (books.length == 0) {
            throw new Error("There are no books.", { cause: 404 });
        }
        return res.status(200).json(books)
    } catch (error) {
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
});

routes.get('/aggregate2', async (req, res, next) => {

    try {
        const books = await aggregate([
            { $match: { year: { $gt: 2000 } } },
            { $project: { title: 1, author: 1, year: 1, _id: 0 } }
        ])
        if (books.length == 0) {
            throw new Error("There are no books.", { cause: 404 });
        }
        return res.status(200).json(books)
    } catch (error) {
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
});


routes.get('/aggregate3', async (req, res, next) => {

    try {
        const books = await aggregate([
            { $project: { title: 1, genres: 1, _id: 0 } },
            { $unwind: "$genres" }
        ])
        if (books.length == 0) {
            throw new Error("There are no books.", { cause: 404 });
        }
        return res.status(200).json(books)
    } catch (error) {
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
});


routes.get('/aggregate4', async (req, res, next) => {

    try {
        const books = await aggregate4()
        if (books.length == 0) {
            throw new Error("There are no books.", { cause: 404 });
        }
        return res.status(200).json(books)
    } catch (error) {
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
});
export default routes