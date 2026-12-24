import type {ErrorRequestHandler} from 'express';
import { z ,ZodError } from 'zod';
import { AppError } from "../utils/AppError.js";
import { env } from "../config/env.js";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if(err instanceof AppError) {
    res.status(err.statusCode).json({
      error: {
        code:err.code,
        message: err.message,
        ...(err.details !== undefined && {details: err.details})
      }
    });
    return;
  }

  if(err instanceof ZodError) {
    res.status(400).json({
      error: {
        code: "VALIDATION_ERROR",
        message: "Validation failed",
        details: z.treeifyError(err)
      }
    });
    return;
  }

  console.log("Unexpected error:", err);

  res.status(500).json({
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message: env.NODE_ENV === "production"
        ? "Internal server error"
        : "An unexpected error occurred"
    }
  })
}