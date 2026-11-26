import type { NextFunction, Request, Response } from 'express';
import jwt, { type JwtPayload } from 'jsonwebtoken';
import config from '../config';
import { pool } from '../db';
import type { Role } from '../types';

const auth = (...roles: Role[]) => {
    console.log(roles);
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            // 1. check if the token exist
            // 2. verify token
            // 3.  Check if the user exists
            // 4. Is the  user status active

            // 1. check if the token exist
            const token = req.headers.authorization;

            // 2. verify token
            if (!token) {
                return res.status(401).json({
                    success: false,
                    message: 'Unauthorized access !'
                });
            }

            const decode = jwt.verify(token as string, config.jwt_secret) as JwtPayload;

            // 3.  Check if the user exists
            const user = await pool.query(
                `
        SELECT * FROM users WHERE email=$1
        `,
                [decode.email]
            );

            if (user.rowCount === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'User not found!!'
                });
            }

            // 4. Is the  user status active
            if (!user.rows[0].is_active) {
                return res.status(403).json({
                    success: false,
                    message: 'Forbidden access!!'
                });
            }

            // express typescript namespace: request ar moddhea user set korar process. > middleware> index.d.ts

            if (roles.length && !roles.includes(user.rows[0].role)) {
                return res.status(401).json({
                    success: false,
                    message: 'Unauthorized access !'
                });
            }

            // req: { body: "", user: "" }
            // console.log(req);
            req.user = decode;

            next();
        } catch (error) {
            next(error);
        }
    };
};

export default auth;
