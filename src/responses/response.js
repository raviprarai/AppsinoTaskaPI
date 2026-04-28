import HttpStatus from "http-status-codes";

// ✅ SUCCESS
export const sendSuccessResponse = (
  res,
  data,
  messageType,
  statusCode = HttpStatus.OK
) => {
  return res.status(statusCode).json({
    status_code: String(statusCode),
    message: messageType,
    data: data || {},
  });
};

// ✅ ERROR
export const sendErrorResponse = (
  res,
  data,
  messageType,
  statusCode = HttpStatus.BAD_REQUEST
) => {
  return res.status(statusCode).json({
    status_code: String(statusCode),
    message: messageType,
    data: data || {},
  });
};