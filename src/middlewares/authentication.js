
import { sendErrorResponse } from "../utils/errors.js";
import UserModel from "../model/userModel.js";
import { verifyToken } from "../utils/jwt.js";
export const verifyUserToken = async (req, res, next) => {
  try {
    const token =
      req.headers["accesstoken"] ||
      req.headers["authorization"]?.replace("Bearer ", "");

    if (!token) {
      return sendErrorResponse(res, "Logout", 401);
    }

    const decoded = await verifyToken({ token, key: process.env.JWT_SECRET });
    const user = await UserModel.findById(decoded.id || decoded._id);
    req.tokenData = decoded; 
    req.user = user; 
    next();
  } catch (err) {
    console.error("Token verification failed:", err);
    return sendErrorResponse(
      res,
      "Session expired or invalid. Please log in again.",
      401
    );
  }
};


