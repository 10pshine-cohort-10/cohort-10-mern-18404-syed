import { existsSync } from "node:fs";

if (existsSync(".env")) {
  process.loadEnvFile(".env");
}

const port = Number(process.env.PORT ?? 5000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be a valid TCP port between 1 and 65535.");
}

const nodeEnv = process.env.NODE_ENV ?? "development";
const allowedEnvironments = ["development", "test", "production"] as const;

if (!allowedEnvironments.includes(nodeEnv as (typeof allowedEnvironments)[number])) {
  throw new Error("NODE_ENV must be development, test, or production.");
}

export const env = Object.freeze({
  PORT: port,
  NODE_ENV: nodeEnv as (typeof allowedEnvironments)[number],
  JWT_SECRET: process.env.JWT_SECRET ?? "development-only-change-me",
});
