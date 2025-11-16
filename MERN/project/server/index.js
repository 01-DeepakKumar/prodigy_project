import dotenv from 'dotenv';
import express from 'express';
import Connection from './database/db.js';

import DefaultData from './default.js';


dotenv.config();
const app =express();
const port=8000;

const USERNAME=process.env.DB_USERNAME;
const PASSWORD=process.env.DB_PASSWORD;

Connection(USERNAME,PASSWORD);

app.listen(port,()=>console.log(`server is running successfully on port ${port}`));

DefaultData();