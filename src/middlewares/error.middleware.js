import ApiError from "../utils/ApiError.js";

// Handles requests to routes that do not exist.
export const notFoundHandler = (req, res, next) => {
  const error = new ApiError(
    404,
    `Route not found: ${req.method} ${req.originalUrl}`,
  );

  next(error);
};

// Handles all application errors in one place.
export const errorHandler = (error, req, res, next) => {
  console.error("ERROR DETAILS:", error);

  if (res.headersSent) {
    return next(error);
  }

  let statusCode = error.statusCode || 500;
  let message = error.message || "Internal Server Error";

  // Handle Zod validation errors.
  if (error.name === "ZodError") {
    statusCode = 400;
    message = "Validation failed";
  }

  // Handle Prisma duplicate record errors.
  if (error.code === "P2002") {
    statusCode = 409;
    message = "A record with this information already exists";
  }

  // Handle Prisma record-not-found errors.
  if (error.code === "P2025") {
    statusCode = 404;
    message = "Requested record was not found";
  }

  // Handle unexpected server errors safely.
  if (statusCode >= 500) {
    message = "Internal Server Error";
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};
