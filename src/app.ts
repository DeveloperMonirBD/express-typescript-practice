import type { Application, NextFunction, Request, Response } from 'express';
import express from 'express';
import fs from 'fs';
import globalErrorHandler from './middleware/globalErrorHandler';
import { authRoute } from './modules/auth/auth.route';
import { profileRoute } from './modules/profile/profile.route';
import { userRoute } from './modules/users/user.route';
import requestLogger from './middleware/requestLogger';
import cors from "cors";
import cookieParser from 'cookie-parser';

const app: Application = express();

const corsOptions = {
    origin: 'http://localhost:3000',
    credentials: true,
    optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));
// logger middleware: Histry write kora..
app.use(requestLogger);

app.get('/', (req: Request, res: Response) => {
    res.send('Hello World!');
});

app.use('/api/v1/users', userRoute);
app.use('/api/v1/profiles', profileRoute);
app.use('/api/v1/auth', authRoute);

// 404 Error handler
app.use((req: Request, res: Response) => {
    res.status(404).json({
        success: false,
        message: 'Api route not found!'
    });
});

// Global Error Handler
app.use(globalErrorHandler);

export default app;
