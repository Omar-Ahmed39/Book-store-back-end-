import { Router } from 'express';
import { craeteLogsCollection, craeteTitleindex, createAuthor, createBooksCollection } from './collection.service.js';


const routes = Router();

routes.post('/books', async (req, res, next) => {
    try {
        const collectionStatus = await createBooksCollection()
        if (!collectionStatus) {
            throw new Error("Failed to create collection", { cause: 400 });
        }
        return res.status(201).json({ok : 1})
    } catch (error) {
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
});

routes.post('/authors', async (req, res, next) => {
    try {
        const createdAuthor = await createAuthor(req.body)
        if (!createdAuthor) {
            throw new Error("Failed to create collection", { cause: 400 });
        }
        return res.status(201).json(createdAuthor)
    } catch (error) {
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
});

routes.post('/logs/capped', async (req, res, next) => {
    try {
        const createdLogs = await craeteLogsCollection()
        if (!createdLogs) {
            throw new Error("Failed to create collection", { cause: 400 });
        }
        return res.status(201).json({ok:1})
    } catch (error) {
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
});

routes.post('/books/index', async (req, res, next) => {
    try {
        const createdIndex = await craeteTitleindex()
        if (!createdIndex) {
            throw new Error("Failed to create collection index", { cause: 400 });
        }        
        return res.status(201).json(createdIndex)
    } catch (error) {
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
});

export default routes