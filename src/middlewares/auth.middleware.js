import jwt from "jsonwebtoken";

import prisma from "../config/prisma.js";
import { env } from "../config/env.js";

import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";

// Verify the user's access token.
export const authenticate = asyncHandler(async (req, res, next) => {
  // Read the Authorization header.
  const authorization = req.headers.authorization;

  if (!authorization || !authorization.startsWith("Bearer ")) {
    throw new ApiError(401, "Authentication token is required");
  }

  // Extract the token.
  const token = authorization.split(" ")[1];

  if (!token) {
    throw new ApiError(401, "Authentication token is required");
  }

  let decoded;

  // Verify the JWT.
  try {
    decoded = jwt.verify(token, env.JWT_ACCESS_SECRET);
  } catch (error) {
    throw new ApiError(401, "Invalid or expired access token");
  }

  // Ensure this is an access token.
  if (
    typeof decoded === "string" ||
    decoded.tokenType !== "access" ||
    typeof decoded.sub !== "string"
  ) {
    throw new ApiError(401, "Invalid access token");
  }

  // Find the user in PostgreSQL.
  const user = await prisma.user.findUnique({
    where: {
      id: decoded.sub,
      //searches for a user whose ID matches the ID inside the token.
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
      reputation: true,
      isVerified: true,
    },
  });

  if (!user) {
    throw new ApiError(401, "User account not found");
  }

  // Check account status.
  if (user.status !== "ACTIVE") {
    throw new ApiError(403, "Your account is blocked");
  }

  // Attach the authenticated user to the request.
  req.user = user;

  // Continue to the next middleware or controller.
  next();
});

//Checks whether the user has a valid access token
