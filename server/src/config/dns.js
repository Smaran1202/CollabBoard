import dns from "node:dns";

import { env } from "./env.js";
import { logger } from "./logger.js";

export function configureDns() {
  if (env.dnsServers.length === 0) {
    return;
  }

  dns.setServers(env.dnsServers);
  logger.info("Custom DNS servers configured for Node.js runtime.");
}
