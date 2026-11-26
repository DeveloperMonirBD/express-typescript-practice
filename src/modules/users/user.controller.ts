import type { Request, Response } from 'express';
import { sendResponse } from '../../utils/sendResponse';
import { userService } from './user.service';

const createUser = async (req: Request, res: Response) => {
    try {
        const result = await userService.createUser(req.body);

        sendResponse(res, {
            statusCode: 201,
            success: true,
            message: 'User created successfully!',
            data: result.rows[0]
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

const getAllUsers = async (req: Request, res: Response) => {
    try {
        const result = await userService.getAllUsers();

        if (result.rowCount === 0) {
            res.status(404).json({
                success: false,
                message: 'User not found!'
            });
        }

        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: 'Users retrieved successfully!',
            data: result.rows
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

const getSingleUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const result = await userService.getSingleUser(id as string);

        if (result.rowCount === 0) {
            res.status(404).json({
                success: false,
                message: 'User not found!'
            });
        }

        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: 'User retrieved successfully!',
            data: result.rows[0]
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

const updateUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const result = await userService.updateUser(req.body, id as string);

        if (result.rowCount === 0) {
            res.status(404).json({
                success: false,
                message: 'User not found!'
            });
        }

        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: 'user updated successfully!',
            data: result.rows[0]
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

const deleteUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const result = await userService.deleteUser(id as string);

        if (result.rowCount === 0) {
            res.status(404).json({
                success: false,
                message: 'User not found!'
            });
        }

        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: 'User deleted successfully!'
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

export const userController = {
    createUser,
    getAllUsers,
    getSingleUser,
    updateUser,
    deleteUser
};
