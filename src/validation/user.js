import Joi from "joi";

export const createUserSchema = Joi.object({
  name: Joi.string()
    .trim()
    .min(2)
    .required()
    .messages({
      "string.base": "Name must be a string",
      "string.empty": "Name is required",
      "string.min": "Name must be at least 2 characters",
      "any.required": "Name is required",
    }),

  email: Joi.string()
    .email()
    .required()
    .messages({
      "string.email": "Invalid email format",
      "string.empty": "Email is required",
      "any.required": "Email is required",
    }),

  password: Joi.string()
    .min(4)
    .required()
    .messages({
      "string.min": "Password must be at least 4 characters",
      "string.empty": "Password is required",
      "any.required": "Password is required",
    }),

  address: Joi.string()
    .trim()
    .required()
    .messages({
      "string.empty": "Address is required",
      "any.required": "Address is required",
    }),

  latitude: Joi.number()
    .min(-90)
    .max(90)
    .required()
    .messages({
      "number.base": "Latitude must be a number",
      "number.min": "Latitude must be >= -90",
      "number.max": "Latitude must be <= 90",
      "any.required": "Latitude is required",
    }),

  longitude: Joi.number()
    .min(-180)
    .max(180)
    .required()
    .messages({
      "number.base": "Longitude must be a number",
      "number.min": "Longitude must be >= -180",
      "number.max": "Longitude must be <= 180",
      "any.required": "Longitude is required",
    }),
});

export const distanceSchema = Joi.object({
  destination_latitude: Joi.number()
    .required()
    .min(-90)
    .max(90)
    .messages({
      "number.base": "Destination latitude must be a number",
      "any.required": "Destination latitude is required",
      "number.min": "Latitude must be >= -90",
      "number.max": "Latitude must be <= 90",
    }),

  destination_longitude: Joi.number()
    .required()
    .min(-180)
    .max(180)
    .messages({
      "number.base": "Destination longitude must be a number",
      "any.required": "Destination longitude is required",
      "number.min": "Longitude must be >= -180",
      "number.max": "Longitude must be <= 180",
    }),
});