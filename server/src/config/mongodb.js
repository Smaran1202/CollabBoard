import mongoose from "mongoose";

import { env } from "./env.js";
import { logger } from "./logger.js";

export async function connectMongoDb() {
  mongoose.connection.on("connected", () => {
    logger.info("MongoDB connection established.");
  });

  mongoose.connection.on("error", (error) => {
    logger.error("MongoDB connection error.", { error });
  });

  mongoose.connection.on("disconnected", () => {
    logger.warn("MongoDB connection disconnected.");
  });

  await mongoose.connect(env.mongoDbUri);
}

export async function disconnectMongoDb() {
  await mongoose.disconnect();
}
