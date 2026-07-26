import Redis from "ioredis";

import { env } from "./env.js";
import { logger } from "./logger.js";

export async function connectRedis() {
  const redisClient = new Redis(env.redisUrl, {
    lazyConnect: true,
    maxRetriesPerRequest: 3
  });

  redisClient.on("connect", () => {
    logger.info("Redis connection established.");
  });

  redisClient.on("error", (error) => {
    logger.error("Redis connection error.", { error });
  });

  await redisClient.connect();

  return redisClient;
}

export async function disconnectRedis(redisClient) {
  await redisClient.quit();
}
