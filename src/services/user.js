import UserModel from "../model/userModel.js";
import { generateJwtToken } from "../utils/jwt.js";
import { generatePassword } from "../utils/password.js";
import { createUserSchema, distanceSchema } from "../validation/user.js";
import { calculateDistance } from "../utils/distance.js";

export const createUser = async (req) => {
    try {
        const {
            name,
            email,
            password,
            address,
            latitude,
            longitude
        } = req.body;

        const { error } = createUserSchema.validate(req.body);

        if (error) {
            return {
                status: 0,
                message: error.details[0].message,
                data: {},
            };
        }
        const existingEmail = await UserModel.findOne({ email });
        if (existingEmail) {
            return {
                status: 0,
                message: "Email already exists",
                data: {}
            };
        }

        const hashedPassword = await generatePassword(password);
        let location = {
            type: "Point",
            coordinates: [0, 0]
        };

        if (latitude && longitude) {
            location = {
                type: "Point",
                coordinates: [Number(longitude), Number(latitude)],
            };
        }
        const user = await UserModel.create({
            name,
            email,
            password: hashedPassword,
            address,
            location,
        });
        const token = generateJwtToken({ id: user._id }, "24h");

        return {
            status: 1,
            message: "User created successfully",
            data: {
                name: user.name,
                email: user.email,
                address: user.address,
                latitude: user.location.coordinates[1],
                longitude: user.location.coordinates[0],
                status: user.status,
                register_at: user.createdAt,
                token: token.token
            }
        };

    } catch (error) {
        console.error("createUser error:", error);
        return {
            status: -1,
            message: error.message || "Something went wrong",
            data: {}
        };
    }
};

export const toggleAllUsersStatus = async (req) => {
    try {

        await UserModel.collection.updateMany(
            {},
            [
                {
                    $set: {
                        status: {
                            $cond: [
                                { $eq: ["$status", "active"] },
                                "inactive",
                                "active"
                            ]
                        }
                    }
                }
            ]
        );

        return {
            status: 1,
            message: "All users status updated successfully",
            data: {}
        };

    } catch (error) {
        console.error("toggleAllUsersStatus error:", error);
        return {
            status: -1,
            message: error.message,
            data: {}
        };
    }
};

export const getDistance = async (req) => {
    try {
        const { destination_latitude, destination_longitude } = req.query;
        const { error } = distanceSchema.validate(req.query);

        if (error) {
            return {
                status: 0,
                message: error.details[0].message,
                data: {}
            };
        }

        const user = req.user;

        const userLat = user.location.coordinates[1];
        const userLon = user.location.coordinates[0];

        const distance = calculateDistance(
            userLat,
            userLon,
            Number(destination_latitude),
            Number(destination_longitude)
        );

        return {
            status: 1,
            message: "Distance calculated successfully",
            data: {
                distance: `${distance.toFixed(2)} km`
            }
        };

    } catch (error) {
        console.error("getDistance error:", error);
        return {
            status: -1,
            message: error.message,
            data: {}
        };
    }
};

export const getUserListing = async (req) => {
    try {
        let { week_number } = req.query;

        //  Convert "0,1,2" → [0,1,2]
        if (typeof week_number === "string") {
            week_number = week_number.split(",").map(Number);
        }

        if (!Array.isArray(week_number) || week_number.length === 0) {
            return {
                status: 0,
                message: "week_number is required",
                data: {}
            };
        }

        const daysMap = {
            0: "sunday",
            1: "monday",
            2: "tuesday",
            3: "wednesday",
            4: "thursday",
            5: "friday",
            6: "saturday",
        };

        const users = await UserModel.aggregate([
            {
                $addFields: {
                    dayOfWeek: {
                        $subtract: [{ $dayOfWeek: "$createdAt" }, 1] // convert 1-7 → 0-6
                    }
                }
            },
            {
                $match: {
                    dayOfWeek: { $in: week_number }
                }
            },
            {
                $project: {
                    name: 1,
                    email: 1,
                    dayOfWeek: 1
                }
            },
            {
                $group: {
                    _id: "$dayOfWeek",
                    users: {
                        $push: {
                            name: "$name",
                            email: "$email"
                        }
                    }
                }
            }
        ]);


        const formattedData = {};

        users.forEach(item => {
            const dayName = daysMap[item._id];
            formattedData[dayName] = item.users;
        });

        return {
            status: 1,
            message: "User listing fetched successfully",
            data: formattedData
        };

    } catch (error) {
        console.error("getUserListing error:", error);
        return {
            status: -1,
            message: error.message,
            data: {}
        };
    }
};