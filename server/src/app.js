import compression from "compression";
import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";

import { env } from "./config/env.js";
import { API_RATE_LIMIT, REQUEST_BODY_LIMIT } from "./constants/http.js";
import { errorHandler } from "./middlewares/error-handler.js";
import { notFoundHandler } from "./middlewares/not-found-handler.js";
import { requestLogger } from "./middlewares/request-logger.js";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      credentials: true,
      origin: env.clientUrl
    })
  );
  app.use(compression());
  app.use(cookieParser());
  app.use(express.json({ limit: REQUEST_BODY_LIMIT }));
  app.use(express.urlencoded({ extended: true, limit: REQUEST_BODY_LIMIT }));
  app.use(rateLimit(API_RATE_LIMIT));
  app.use(requestLogger);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
