import morgan from "morgan";

import { NODE_ENVIRONMENTS } from "../constants/environment.js";
import { env } from "../config/env.js";
import { logger } from "../config/logger.js";

export const requestLogger =
  env.nodeEnv === NODE_ENVIRONMENTS.PRODUCTION
    ? morgan("combined", {
        stream: {
          write: (message) => logger.http(message.trim())
        }
      })
    : morgan("dev");
