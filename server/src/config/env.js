import "dotenv/config";
import { z } from "zod";
import { NODE_ENVIRONMENTS } from "../constants/environment.js";
const environmentSchema = z.object({
  CLIENT_URL: z.string().url().default("http://localhost:5173"),
  DNS_SERVERS: z
    .string()
    .default("")
    .transform((value) =>
      value
        .split(",")
        .map((server) => server.trim())
        .filter(Boolean)
    ),
  LOG_LEVEL: z.string().default("info"),
  MONGODB_URI: z.string().min(1).default("mongodb://127.0.0.1:27017/collabboard"),
  NODE_ENV: z
    .enum([
      NODE_ENVIRONMENTS.DEVELOPMENT,
      NODE_ENVIRONMENTS.TEST,
      NODE_ENVIRONMENTS.PRODUCTION
    ])
    .default(NODE_ENVIRONMENTS.DEVELOPMENT),
  PORT: z.coerce.number().int().positive().default(4000),
  REDIS_URL: z.string().min(1).default("redis://127.0.0.1:6379")
});

const parsedEnvironment = environmentSchema.safeParse(process.env);

if (!parsedEnvironment.success) {
  throw new Error("Invalid environment configuration.");
}

export const env = {
  clientUrl: parsedEnvironment.data.CLIENT_URL,
  dnsServers: parsedEnvironment.data.DNS_SERVERS,
  logLevel: parsedEnvironment.data.LOG_LEVEL,
  mongoDbUri: parsedEnvironment.data.MONGODB_URI,
  nodeEnv: parsedEnvironment.data.NODE_ENV,
  port: parsedEnvironment.data.PORT,
  redisUrl: parsedEnvironment.data.REDIS_URL
};
