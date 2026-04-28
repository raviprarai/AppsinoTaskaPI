import * as userService from "../services/user.js";
import { sendSuccessResponse, sendErrorResponse } from "../responses/response.js";

export const createUser = async (req, res) => {
    try {
        const result = await userService.createUser(req);
        if (result.status === -1) throw new Error(result.message);

        if (result.status === 0) {
            return sendErrorResponse(res,result.data,  result.message, 400);
        }

        return sendSuccessResponse(res, result.data, result.message, 200);
    }
    catch (err) {
        return sendErrorResponse(res, err.message || "Something went wrong", 500, "ERR_SERVER", {});
    }
};

export const toggleAllUsersStatus = async (req, res) => {
    try {
        const result = await userService.toggleAllUsersStatus(req);

        if (result.status === -1) throw new Error(result.message);

        if (result.status === 0) {
            return sendErrorResponse(res, result.data, result.message, 400);
        }

        return sendSuccessResponse(res, result.data, result.message, 200);

    } catch (err) {
        return sendErrorResponse(res, {}, err.message, 500);
    }
};

export const getDistance = async (req, res) => {
    try {
        const result = await userService.getDistance(req);

        if (result.status === -1) throw new Error(result.message);

        if (result.status === 0) {
            return sendErrorResponse(res, result.data, result.message, 400);
        }

        return sendSuccessResponse(res, result.data, result.message, 200);

    } catch (err) {
        return sendErrorResponse(res, {}, err.message, 500);
    }
};

export const getUserListing = async (req, res) => {
    try {
        const result = await userService.getUserListing(req);

        if (result.status === -1) throw new Error(result.message);

        if (result.status === 0) {
            return sendErrorResponse(res, result.data, result.message, 400);
        }

        return sendSuccessResponse(res, result.data, result.message, 200);

    } catch (err) {
        return sendErrorResponse(res, {}, err.message, 500);
    }
};