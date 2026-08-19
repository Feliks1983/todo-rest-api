import { Request, Response, ErrorRequestHandler } from "express";

export const notFoundHandler = (req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: "Route not found",
    message: `${req.method} ${req.originalUrl} does not exist`,
  });
};

export const errorHandler: ErrorRequestHandler = (error, req, res, next) => {
  console.error("ERROR:", error);

  const statusCode =
    typeof error?.statusCode === "number" ? error.statusCode : 500;

  const response: {
    success: false;
    error: string;
    stack?: string;
  } = {
    success: false,
    error: error?.message || "Internal server error",
  };

  if (process.env.NODE_ENV !== "production" && error?.stack) {
    response.stack = error.stack;
  }

  res.status(statusCode).json(response);
};
