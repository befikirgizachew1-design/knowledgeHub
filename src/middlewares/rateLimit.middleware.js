import { rateLimit } from "express-rate-limit";
import ApiError from "../utils/ApiError.js";

// Reusable rate limiter creator
const createRateLimiter = (windowMs, limit, message) => {
  return rateLimit({
    windowMs,
    limit,
    standardHeaders: "draft-8",
    legacyHeaders: false,

    handler: (req, res, next) => {
      next(new ApiError(429, message));
    },
  });
};

// Registration: 5 requests per 15 minutes
export const registerLimiter = createRateLimiter(
  15 * 60 * 1000,
  5,
  "Too many registration attempts. Please try again later.",
);

// Login: 5 requests per 15 minutes
export const loginLimiter = createRateLimiter(
  15 * 60 * 1000,
  5,
  "Too many login attempts. Please try again later.",
);

// Forgot password: 3 requests per 15 minutes
export const forgotPasswordLimiter = createRateLimiter(
  15 * 60 * 1000,
  3,
  "Too many password reset attempts. Please try again later.",
);
