import { createServer } from "node:http";
import { app } from "./app.js";
import { env } from "./config/env.js";

const server = createServer(app);

server.listen(env.PORT, () => {
  console.info(`Notes App API listening on port ${env.PORT} (${env.NODE_ENV}).`);
});

const shutdown = (signal: NodeJS.Signals) => {
  console.info(`${signal} received. Closing HTTP server...`);

  server.close((error) => {
    if (error) {
      console.error("Error while closing the HTTP server:", error);
      process.exitCode = 1;
      return;
    }

    console.info("HTTP server closed.");
  });
};

process.once("SIGINT", () => shutdown("SIGINT"));
process.once("SIGTERM", () => shutdown("SIGTERM"));

server.on("error", (error) => {
  console.error("HTTP server error:", error);
  process.exitCode = 1;
});
