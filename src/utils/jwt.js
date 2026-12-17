import jwt from "jsonwebtoken";
import { createHash } from "node:crypto";

import { env } from "../config/env.js";

// Generate an access token.
export const generateAccessToken = (user) => {
  return jwt.sign(
    {
      sub: user.id,
      role: user.role,
      tokenType: "access",
      //client is authorized to call protected APIs
    },
    env.JWT_ACCESS_SECRET,
    {
      expiresIn: env.ACCESS_TOKEN_EXPIRES_IN,
    },
  );
  //the function Creates a short-lived token
};

// Generate a refresh token, which protectsuser accounts from stolen tokens
export const generateRefreshToken = (user) => {
  return jwt.sign(
    {
      sub: user.id,
      tokenType: "refresh",
    },
    env.JWT_REFRESH_SECRET,
    {
      expiresIn: env.REFRESH_TOKEN_EXPIRES_IN,
    },
  );
  //the function Creates a longer-lived token so  users don't have to type their password every 15 min
};

// Generate both tokens.
export const generateTokenPair = (user) => {
  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  return {
    accessToken,
    refreshToken,
  };
};

// Hash a refresh token before storing it in PostgreSQL.
export const hashToken = (token) => {
  return createHash("sha256").update(token).digest("hex");
  // Securing the Token Before Saving to PostgreSQL
};

// Get the expiration date of a JWT.
export const getTokenExpiry = (token) => {
  const decoded = jwt.decode(token);

  if (!decoded || typeof decoded === "string" || !decoded.exp) {
    throw new Error("Unable to determine token expiration");
  }
  // Converting JWT Expiration into a Prisma DateTime

  return new Date(decoded.exp * 1000);
};
