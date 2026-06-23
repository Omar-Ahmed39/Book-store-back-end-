import { Router } from 'express';
import { createLog } from './logs.service.js';
import { ObjectId } from 'mongodb';


const routes = Router();

routes.post('/', async (req, res, next) => {
    try {
        req.body.book_id = new ObjectId(req.body.book_id)
        const CreatedLog = await createLog(req.body)
        if (!CreatedLog) {
            throw new Error("Failed to create log", { cause: 400 });
        }
        return res.status(201).json(CreatedLog)
    } catch (error) {
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
});

export default routes
