import type { NextFunction, Request, Response } from 'express';
import fs from 'fs';

const requestLogger = (req: Request, res: Response, next: NextFunction) => {
    const log = `Method: ${req.method} | URL: ${req.originalUrl} | Time: ${new Date().toISOString()}\n`;

    fs.appendFile('logger.txt', log, err => {
        if (err) {
            console.error('Logger Error:', err);
        }
    });

    next();
};

export default requestLogger;
