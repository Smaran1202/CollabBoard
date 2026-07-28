import { Server } from "socket.io";

import { env } from "./env.js";

export function initializeSocket(httpServer) {
  return new Server(httpServer, {
    cors: {
      credentials: true,
      origin: env.clientUrl
    }
  });
}
