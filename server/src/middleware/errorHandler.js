import { ZodError } from "zod";
import multer from "multer";

export function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

export function errorHandler(err, req, res, next) {
  if (err instanceof ZodError) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      requestId: req.requestId,
      errors: err.errors.map((e) => ({
        field: e.path.join("."),
        message: e.message
      }))
    });
  }

  if (err instanceof multer.MulterError) {
    return res.status(400).json({
      success: false,
      message: err.code === "LIMIT_FILE_SIZE" ? "File size exceeds 5MB limit" : err.message,
      requestId: req.requestId
    });
  }

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON payload",
      requestId: req.requestId
    });
  }

  if (err.code === "P2002") {
    return res.status(409).json({
      success: false,
      message: "A record with this unique value already exists",
      requestId: req.requestId
    });
  }

  if (err.code === "P2025") {
    return res.status(404).json({
      success: false,
      message: "Requested record was not found",
      requestId: req.requestId
    });
  }

  console.error("API Error:", req.requestId || "", err);

  const statusCode = err.statusCode || 500;
  const isProd = process.env.NODE_ENV === "production";
  res.status(statusCode).json({
    success: false,
    message: statusCode >= 500 && isProd ? "Internal server error" : err.message || "Internal server error",
    requestId: req.requestId
  });
}
