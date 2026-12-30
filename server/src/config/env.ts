import { existsSync } from "node:fs";

if (existsSync(".env")) {
  process.loadEnvFile(".env");
}

const nodeEnv = process.env.NODE_ENV ?? "development";
const allowedEnvironments = ["development", "test", "production"] as const;
if (!allowedEnvironments.includes(nodeEnv as (typeof allowedEnvironments)[number])) {
  throw new Error("NODE_ENV must be development, test, or production.");
}

const port = Number(process.env.PORT ?? 5000);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be a valid TCP port between 1 and 65535.");
}

const configuredDatabaseUrl = process.env.DATABASE_URL;
if (nodeEnv === "production" && !configuredDatabaseUrl?.trim()) {
  throw new Error("Production requires DATABASE_URL to be configured explicitly.");
}
const databaseUrl = configuredDatabaseUrl ?? "mysql://root@localhost:3306/notes_app";
let parsedDatabaseUrl: URL;
try {
  parsedDatabaseUrl = new URL(databaseUrl);
} catch {
  throw new Error("DATABASE_URL must be a valid MySQL connection URL.");
}
if (parsedDatabaseUrl.protocol !== "mysql:" || !parsedDatabaseUrl.hostname || !parsedDatabaseUrl.pathname.slice(1)) {
  throw new Error("DATABASE_URL must include a MySQL host and database name.");
}

const configuredSecret = process.env.JWT_SECRET;
const developmentSecret = "development-only-change-me";
if (configuredSecret !== undefined && !configuredSecret.trim()) {
  throw new Error("JWT_SECRET must not be empty.");
}
if (nodeEnv === "production") {
  const secret = configuredSecret?.trim();
  if (!secret || secret.length < 32 || /development-only|replace-with|change-me|example|placeholder|your-secret/i.test(secret)) {
    throw new Error("Production requires a unique JWT_SECRET of at least 32 characters.");
  }
}

const logLevel = process.env.LOG_LEVEL ?? (nodeEnv === "test" ? "silent" : "info");
const allowedLogLevels = ["fatal", "error", "warn", "info", "debug", "trace", "silent"];
if (!allowedLogLevels.includes(logLevel)) {
  throw new Error("LOG_LEVEL must be a valid Pino log level.");
}

export const env = Object.freeze({
  PORT: port,
  NODE_ENV: nodeEnv as (typeof allowedEnvironments)[number],
  DATABASE_URL: databaseUrl,
  JWT_SECRET: configuredSecret?.trim() || developmentSecret,
  LOG_LEVEL: logLevel,
});
