import type { Request, Response } from 'express';
import { sendResponse } from '../../utils/sendResponse';
import { authService } from './auth.service';

const loginUser = async (req: Request, res: Response) => {
    try {
        const result = await authService.loginUser(req.body);

        const { refreshToken } = result;

        res.cookie('refreshToken', refreshToken, {
            secure: false,
            httpOnly: true,
            sameSite: 'lax',
            path: '/',
            domain: 'localhost'
        });

        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: 'user logged in successfully!',
            data: result
        });
    } catch (error: any) {
        sendResponse(res, {
            statusCode: 500,
            success: false,
            message: error?.message,
            error: error
        });
    }
};

const generateToken = async (req: Request, res: Response) => {
    try {
        const result = await authService.generateAccessToken(req.cookies.refreshToken);

        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: 'Access token generated successfully!',
            data: result
        });
    } catch (error: any) {
        sendResponse(res, {
            statusCode: 500,
            success: false,
            message: error?.message,
            error: error
        });
    }
};

export const authController = {
    loginUser,
    generateToken
};
