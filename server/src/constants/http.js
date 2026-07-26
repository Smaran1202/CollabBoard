export const HTTP_STATUS = {
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500
};

export const REQUEST_BODY_LIMIT = "1mb";

export const API_RATE_LIMIT = {
  legacyHeaders: false,
  limit: 100,
  standardHeaders: "draft-7",
  windowMs: 15 * 60 * 1000
};
