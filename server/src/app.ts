import express from "express";
import healthRouter from "./routes/health.routes.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFound } from "./middleware/notFound.js";
import { requestLogger } from "./middleware/requestLogger.js";

export const app = express();

app.disable("x-powered-by");
app.use(requestLogger);
app.use(express.json({ limit: "1mb" }));

app.use("/api/health", healthRouter);

app.use(notFound);
app.use(errorHandler);
