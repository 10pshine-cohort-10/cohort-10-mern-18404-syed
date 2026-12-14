import type { ErrorRequestHandler } from "express";
import { HttpError } from "../utils/HttpError.js";
import { logger } from "../utils/logger.js";

export const errorHandler: ErrorRequestHandler = (error: unknown, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  const reportedStatus =
    error instanceof HttpError
      ? error.statusCode
      : typeof error === "object" && error !== null && "status" in error
        ? error.status
        : undefined;
  const statusCode =
    typeof reportedStatus === "number" &&
    Number.isInteger(reportedStatus) &&
    reportedStatus >= 400 &&
    reportedStatus <= 599
      ? reportedStatus
      : 500;
  const message =
    error instanceof HttpError || (statusCode < 500 && error instanceof Error)
      ? error.message
      : "An unexpected error occurred.";

  if (statusCode >= 500) {
    logger.error(
      { err: error, method: req.method, path: req.path, statusCode },
      "Unhandled request error",
    );
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};
