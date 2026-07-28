import { HTTP_STATUS } from "../constants/http.js";

export class AppError extends Error {
  constructor(
    message,
    statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR,
    errors = [],
    isOperational = true
  ) {
    super(message);

    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.errors = errors;
    this.isOperational = isOperational;

    Error.captureStackTrace(this, this.constructor);
  }
}

export class ValidationError extends AppError {
  constructor(message = "Validation failed.", errors = []) {
    super(message, HTTP_STATUS.BAD_REQUEST, errors);
  }
}

export class AuthenticationError extends AppError {
  constructor(message = "Authentication required.") {
    super(message, HTTP_STATUS.UNAUTHORIZED);
  }
}

export class AuthorizationError extends AppError {
  constructor(message = "Insufficient permissions.") {
    super(message, HTTP_STATUS.FORBIDDEN);
  }
}

export class ConflictError extends AppError {
  constructor(message = "Resource conflict.") {
    super(message, HTTP_STATUS.CONFLICT);
  }
}

export class NotFoundError extends AppError {
  constructor(message = "Resource not found.") {
    super(message, HTTP_STATUS.NOT_FOUND);
  }
}
