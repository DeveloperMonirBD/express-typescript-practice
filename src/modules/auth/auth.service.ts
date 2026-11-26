import bcrypt from 'bcryptjs';
import jwt, { type JwtPayload } from 'jsonwebtoken';
import config from '../../config';
import { pool } from '../../db';
import type { ILoginUser } from './auth.interface';

const loginUser = async (payload: ILoginUser) => {
    // Check if the user exist
    // Check if the password match
    // Check the user status
    // if pass all then generate jwt token

    const { email, password } = payload;

    // Check if the user exist
    const user = await pool.query(
        `
        SELECT * FROM users WHERE email=$1
        `,
        [email]
    );

    console.log(user.rows[0]);

    if (user.rowCount === 0) {
        throw new Error('Invalid credentials!!');
    }

    // Check if the password match
    const matchPassword = await bcrypt.compare(password, user.rows[0].password);

    if (!matchPassword) {
        throw new Error('Invalid credentials!!');
    }

    // Check the user status
    if (!user.rows[0].is_active) {
        throw new Error('user access denied!!');
    }

    // if pass all then generate jwt token
    const jwtPayload = {
        id: user.rows[0].id,
        name: user.rows[0].name,
        email: user.rows[0].email,
        role: user.rows[0].role
    };

    const accessToken = jwt.sign(jwtPayload, config.jwt_secret, { expiresIn: '1h' });

    const refreshToken = jwt.sign(jwtPayload, config.jwt_refresh_secret, { expiresIn: '10d' });

    delete user.rows[0].password;
    return { accessToken, refreshToken, user: user.rows[0] };
};

const generateAccessToken = async (token: string) => {
    // 1. Verify refresh token
    // 2.  Check if the user exists
    // 3. Is the  user status active

    // 1. Verify refresh token
    if (!token) {
        throw new Error('Unauthorized Access!!');
    }

    const decode = jwt.verify(token as string, config.jwt_refresh_secret) as JwtPayload;

    // 2.  Check if the user exists
    const user = await pool.query(
        `
        SELECT * FROM users WHERE email=$1
        `,
        [decode.email]
    );

    if (user.rowCount === 0) {
        throw new Error('User not found !!');
    }

    // 3. Is the  user status active
    if (!user.rows[0].is_active) {
        throw new Error('Forbidden access!!');
    }

    const jwtPayload = {
        id: user.rows[0].id,
        name: user.rows[0].name,
        email: user.rows[0].email,
        role: user.rows[0].role
    };

    const accessToken = jwt.sign(jwtPayload, config.jwt_secret, { expiresIn: '1h' });

    return { accessToken };
};

export const authService = {
    loginUser,
    generateAccessToken
};
