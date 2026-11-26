import type { Request, Response } from "express";
import { profileService } from "./profile.service";
import { sendResponse } from "../../utils/sendResponse";

const createProfile = async (req: Request, res: Response) => {
    try {
        const result = await profileService.createProfile(req.body);

        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: 'User created successfully!',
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
}


export const profileController = {
    createProfile
}