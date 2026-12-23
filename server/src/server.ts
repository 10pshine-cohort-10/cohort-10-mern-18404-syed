import { createServer } from "node:http";
import { app } from "./app.js";
import { env } from "./config/env.js";
import { prisma } from "./data/prisma.js";
import { logger } from "./utils/logger.js";

const server = createServer(app);
let shuttingDown = false;

server.listen(env.PORT, () => {
  logger.info({ port: env.PORT, environment: env.NODE_ENV }, "Notes App API listening");
});

async function shutdown(signal: NodeJS.Signals): Promise<void> {
  if (shuttingDown) return;
  shuttingDown = true;
  logger.info({ signal }, "Shutdown signal received");

  let shutdownFailed = false;
  try {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
    logger.info("HTTP server closed");
  } catch (error) {
    shutdownFailed = true;
    logger.error({ err: error }, "Error while closing HTTP server");
  } finally {
    try {
      await prisma.$disconnect();
      logger.info("Prisma connection pool disconnected");
    } catch (error) {
      shutdownFailed = true;
      logger.error({ err: error }, "Error while disconnecting Prisma");
    }
  }

  if (shutdownFailed) process.exitCode = 1;
}

process.once("SIGINT", () => void shutdown("SIGINT"));
process.once("SIGTERM", () => void shutdown("SIGTERM"));

server.on("error", (error) => {
  logger.error({ err: error }, "HTTP server error");
  process.exitCode = 1;
});
