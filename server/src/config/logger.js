import winston from "winston";

import { NODE_ENVIRONMENTS } from "../constants/environment.js";
import { env } from "./env.js";

const logFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.errors({ stack: true }),
  winston.format.json()
);

export const logger = winston.createLogger({
  defaultMeta: {
    service: "collabboard-api"
  },
  format: logFormat,
  level: env.logLevel,
  transports: [new winston.transports.Console()]
});

if (env.nodeEnv === NODE_ENVIRONMENTS.DEVELOPMENT) {
  logger.format = winston.format.combine(
    winston.format.colorize(),
    winston.format.timestamp(),
    winston.format.printf(({ level, message, timestamp, ...metadata }) => {
      const details = Object.keys(metadata).length > 0 ? ` ${JSON.stringify(metadata)}` : "";

      return `${timestamp} ${level}: ${message}${details}`;
    })
  );
}
