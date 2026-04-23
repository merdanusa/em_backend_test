import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError";

const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ message: err.message });
    return;
  }

  if (err.name === "ValidationError") {
    res.status(400).json({ message: err.message });
    return;
  }

  if ((err as any).code === 11000) {
    res.status(409).json({ message: "Email already exists" });
    return;
  }

  console.error(err);
  res.status(500).json({ message: "Internal server error" });
};

export default errorHandler;
