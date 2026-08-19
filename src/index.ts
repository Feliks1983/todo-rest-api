import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import apiRouter from "./routes";
import loggingMiddleware from "./middleware/LoggingMiddleware";
import { notFoundHandler, errorHandler } from "./middleware/errorHandler";
import { requestLogger } from "./middleware/requestLogger";
import middleware from "./middleware/Middleware";
dotenv.config();

const app = express();

app.use(loggingMiddleware);

const config = {
  port: Number(process.env.PORT) || 3001,
  nodeEnv: process.env.NODE_ENV || "development",
  corsOrigin: process.env.CORS_ORIGIN || "http://localhost:3001",
};

app.use(cors({ origin: config.corsOrigin }));
app.use(express.json());

app.use(requestLogger);
app.use(helmet());
app.get("/", (req, res) => {
  res.json({
    success: true,
    name: "Todo REST API",
    version: "1.0.0",
    description: "REST API for managing Todo tasks",
    environment: config.port,
    links: {
      health: "/api/health",
      todos: "/api/todos",
      stats: "/api/todos/stats",
    },
  });
});

app.use("/api", apiRouter, middleware);
app.use(notFoundHandler);
app.use(errorHandler);
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
    method: req.method,
    path: req.originalUrl,
  });
});

app.listen(config.port, () => {
  console.log(
    `Server running on port ${config.port} in ${config.nodeEnv} mode`,
  );
    console.log(`Todo REST API running on http://localhost:${config.port}`);

    console.log(`Health: http://localhost:${config.port}/api/health`);

    console.log(`Todos: http://localhost:${config.port}/api/todos`);
});
