import express from 'express'
import {  bookRouter, collectionRouter, logsRouter } from './modules/index.js';
import { connectDB } from './DB/index.js';

const app = express()

const port = 3000

app.listen(port , ()=>{
    console.log("server start at port:" , port);
})

connectDB()
app.use(express.json())

app.use("/books" , bookRouter)
app.use("/logs" , logsRouter)
app.use("/collection" , collectionRouter)
