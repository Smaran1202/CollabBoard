import { ZodError } from "zod";

import { HTTP_STATUS } from "../constants/http.js";
import { AppError, ValidationError } from "../errors/index.js";
import { logger } from "../config/logger.js";

function normalizeError(error) {
  if (error instanceof ZodError) {
    return new ValidationError(
      "Validation failed.",
      error.issues.map((issue) => ({
        message: issue.message,
        path: issue.path.join(".")
      }))
    );
  }

  if (error instanceof AppError) {
    return error;
  }

  return new AppError("Internal server error.", HTTP_STATUS.INTERNAL_SERVER_ERROR, [], false);
}

export function errorHandler(error, req, res, next) {
  void next;

  const normalizedError = normalizeError(error);

  if (!normalizedError.isOperational) {
    logger.error("Unhandled application error.", { error });
  }

  res.status(normalizedError.statusCode ?? HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
    success: false,
    message: normalizedError.message,
    errors: normalizedError.errors ?? []
  });
}
