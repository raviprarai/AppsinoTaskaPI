import BugsModel from "../model/bugs.model.js";
import logger from "../core/logger.js";

export function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  const code = err.code || "ERR_GENERIC";
  const message = err.message || "Internal Server Error";

  BugsModel.create({
    error: message,
    status,
    code,
    meta: { stack: err.stack },
    request: {
      method: req.method,
      url: req.originalUrl,
      headers: {
        "user-agent": req.headers["user-agent"],
        authorization: req.headers["authorization"],
      },
      body: req.body,
    },
  }).catch((dbErr) => {
    logger.error({ dbErr }, "Failed to persist error log");
  });

  logger.error({ err, status, code, url: req.originalUrl }, "Unhandled error");

  return res.status(status).json({
    success: false,
    status,
    code,
    message:
      process.env.NODE_ENV === "production" && status === 500
        ? "Internal Server Error"
        : message,
    data: {},
  });
}
