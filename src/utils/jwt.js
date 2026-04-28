import jwt from "jsonwebtoken";
import 'dotenv/config';
import config from "../core/config.js";

export const generateJwtToken = (data, time) => {
    const secretKey = config.JWT_SECRET;
    try {
        const payload = { ...data };
        if (payload.exp) delete payload.exp;
        const token = time
            ? jwt.sign(payload, secretKey, { expiresIn: time })
            : jwt.sign(payload, secretKey);

        return {
            status: 1,
            token,
        };
    } catch (error) {
        console.log("JWT Error:", error);
        return {
            status: 0,
            error: error.message || error,
        };
    }
};

export const verifyToken = ({ token, key }) => {
    return new Promise((resolve, reject) => {
      jwt.verify(token, key, (err, decoded) => {
        if (err) {
          reject(err);
        } else {
          resolve(decoded);
        }
      });
    });
  };
  