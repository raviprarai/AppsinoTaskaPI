import BugsModel from "../model/bugs.model.js";
import logger from "../core/logger.js";


export const sendErrorResponse = async (
  res,
  message = "Internal Server Error",
  status = 500,
  code = "ERR_GENERIC",
  meta = {}
) => {
  try {
    await BugsModel.create({
      error: typeof message === "string" ? message : JSON.stringify(message),
      status,
      code,
      meta,
    });
  } catch (err) {
    logger.error({ err }, "Failed to persist error log");
  }

  logger.error({ status, code, message, meta }, "API error response");

  return res.status(status).json({
    success: false,
    status,
    code,
    message: typeof message === "string" ? message : "An error occurred",
    data: {},
    meta,
  });
};

export const sendSuccessResponse = (
  res,
  message = "OK",
  data = {},
  status = 200,
  code = "SUCCESS"
) => {
  return res.status(status).json({
    success: true,
    status,
    code,
    message,
    data,
  });
};
