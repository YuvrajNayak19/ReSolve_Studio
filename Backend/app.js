import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import DB_CONNECT from './db/index.js'; 

// Force absolute path resolution for .env
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, './.env') });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:3000', credentials: true }));
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(cookieParser());

import userRouter from './routers/user.router.js'

app.use("/api/v1/users", userRouter)

DB_CONNECT()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`🚀 Resolve Studio Server running on http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.error("Database initialization failed:", err);
    });