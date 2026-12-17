import bcrypt from "bcrypt";

import prisma from "../config/prisma.js";
import ApiError from "../utils/ApiError.js";

import { generateTokenPair, hashToken, getTokenExpiry } from "../utils/jwt.js";

import { env } from "../config/env.js";

import jwt from "jsonwebtoken";

import { sendVerificationEmail } from "./email.service.js";

const SALT_ROUNDS = 12;
//how many times bcrypt hashes a password

// Register a new user.
// Register a new user and send a verification email.
export const registerUser = async (userData) => {
  const { name, email, password } = userData;

  // Step 1: Hash the user's password.
  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  // Step 2: Create the user in PostgreSQL.
  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      reputation: true,
      isVerified: true,
      createdAt: true,
    },
  });

  // Step 3: Generate an email verification token.
  const verificationToken = jwt.sign(
    {
      sub: user.id,
      purpose: "email-verification",
    },
    env.JWT_EMAIL_VERIFICATION_SECRET,
    {
      expiresIn: "24h",
    }
  );

  // Step 4: Create the verification link.
  const verificationUrl =
    `${env.API_BASE_URL}/api/v1/auth/verify-email?token=${encodeURIComponent(verificationToken)}`;

  // Step 5: Send the verification email.
  await sendVerificationEmail(
    user.email,
    user.name,
    verificationUrl
  );

  // Step 6: Return the user.
  return {
    ...user,
    message: "Registration successful. Please check your email to verify your account.",
  };
};

// Log in an existing user.
export const loginUser = async (loginData) => {
  const { email, password } = loginData;

  // Find the user using their email.
  const user = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  // Do not reveal whether the email exists.
  if (!user) {
    throw new ApiError(401, "Invalid email or password");
  }

  // Check whether the account is blocked.
  if (user.status !== "ACTIVE") {
    throw new ApiError(403, "Your account is blocked");
  }

  // Compare the entered password with the stored hash.
  const passwordIsValid = await bcrypt.compare(password, user.password);
  //it compare with an existing password

  if (!passwordIsValid) {
    throw new ApiError(401, "Invalid email or password");
  }

  // Generate access and refresh tokens.
  const tokens = generateTokenPair(user);

  // Store only the refresh-token hash.
  await prisma.refreshToken.create({
    data: {
      tokenHash: hashToken(tokens.refreshToken),
      userId: user.id,
      expiresAt: getTokenExpiry(tokens.refreshToken),
    },
    //this stores the hashed refresh token in your RefreshToken table
  });

  // Never return the password or password hash.
  const safeUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    reputation: user.reputation,
    isVerified: user.isVerified,
    createdAt: user.createdAt,
  };

  return {
    user: safeUser,
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken,
  };
};

export const refreshUserToken = async (refreshToken) => {
  let decoded;

  // Step 1: Verify the refresh token
  try {
    decoded = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET);
  } catch (error) {
    throw new ApiError(401, "Invalid or expired refresh token");
  }

  // Step 2: Check the token's payload
  if (
    typeof decoded === "string" ||
    decoded.tokenType !== "refresh" ||
    typeof decoded.sub !== "string"
  ) {
    throw new ApiError(401, "Invalid refresh token");
  }

  // Step 3: Hash the token to find its database record
  const tokenHash = hashToken(refreshToken);

  const storedToken = await prisma.refreshToken.findUnique({
    where: { tokenHash },
  });

  const now = new Date();

  if (
    !storedToken ||
    storedToken.revokedAt ||
    storedToken.expiresAt <= now ||
    storedToken.userId !== decoded.sub
  ) {
    throw new ApiError(401, "Refresh token is no longer valid");

    //Prevents attackers from copying active tokens
  }

  // Step 4: Check the user
  const user = await prisma.user.findUnique({
    where: { id: decoded.sub },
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

  if (user.status !== "ACTIVE") {
    throw new ApiError(403, "Your account is blocked");
  }

  // Step 5: Generate a new token pair
  const tokens = generateTokenPair(user);

  // Step 6: Revoke the old token and save the new token
  await prisma.$transaction(async (tx) => {
    const revoked = await tx.refreshToken.updateMany({
      where: {
        id: storedToken.id,
        revokedAt: null,
        expiresAt: { gt: now },
      },
      data: {
        revokedAt: now,
      },
    });

    if (revoked.count !== 1) {
      throw new ApiError(401, "Refresh token has already been used");
    }

    await tx.refreshToken.create({
      data: {
        tokenHash: hashToken(tokens.refreshToken),
        userId: user.id,
        expiresAt: getTokenExpiry(tokens.refreshToken),
      },
    });
  });

  // Step 7: Return the new tokens
  return {
    user,
    ...tokens,
  };
};

export const logoutUser = async (userId, refreshToken) => {
  const tokenHash = hashToken(refreshToken);

  const result = await prisma.refreshToken.updateMany({
    where: {
      tokenHash,
      userId,
      revokedAt: null,
    },
    data: {
      revokedAt: new Date(),
    },
  });

  if (result.count === 0) {
    throw new ApiError(401, "Refresh token is invalid or already revoked");
  }

  return true;
};

