import mongoose from "mongoose";
import createModel from "../utils/models.js";
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            default: ""
        },
        email: {
            type: String,
            unique: true
        },
        password: {
            type: String,
            required: true
        },
        address: {
            type: String,
            required: true
        },

        location: {
            type: {
                type: String,
                enum: ["Point"],
                default: "Point",
            },
            coordinates: {
                type: [Number], 
                required: true,
                validate: {
                    validator: (val) => val.length === 2,
                    message: "Coordinates must be [lng, lat]",
                },
            },
        },
        
        status: {
            type: String,
            enum: ["active", "inactive"],
            default: "active",
        },
    },
    {
        strict: true,
        collection: "User",
        versionKey: false,
        timestamps: true,
    },
);

const UserModel = createModel("User", userSchema);
export default UserModel;
