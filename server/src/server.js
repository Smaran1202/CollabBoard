import dotenv from "dotenv";
import { createServer } from "node:http";

dotenv.config();

const [
  { createApp },
  { connectMongoDb, disconnectMongoDb },
  { connectRedis, disconnectRedis },
  { configureDns },
  { env },
  { logger },
  { initializeSocket }
] = await Promise.all([
  import("./app.js"),
  import("./config/mongodb.js"),
  import("./config/redis.js"),
  import("./config/dns.js"),
  import("./config/env.js"),
  import("./config/logger.js"),
  import("./config/socket.js")
]);

const app = createApp();
const httpServer = createServer(app);

let redisClient;
let socketServer;

async function startServer() {
  configureDns();
  await connectMongoDb();
  redisClient = await connectRedis();
  socketServer = initializeSocket(httpServer);

  httpServer.listen(env.port, () => {
    logger.info(`CollabBoard server listening on port ${env.port}`);
  });
}

async function shutdown(signal) {
  logger.info(`Received ${signal}. Starting graceful shutdown.`);

  httpServer.close(async () => {
    try {
      socketServer?.close();
      redisClient && (await disconnectRedis(redisClient));
      await disconnectMongoDb();

      logger.info("Graceful shutdown completed.");
      process.exit(0);
    } catch (error) {
      logger.error("Graceful shutdown failed.", { error });
      process.exit(1);
    }
  });
}

process.on("SIGTERM", () => {
  void shutdown("SIGTERM");
});

process.on("SIGINT", () => {
  void shutdown("SIGINT");
});

startServer().catch((error) => {
  logger.error("Failed to start server.", { error });
  process.exit(1);
});
