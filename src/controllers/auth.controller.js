import {
  registerUser,
  loginUser,
  refreshUserToken,
} from "../services/auth.service.js";

import asyncHandler from "../utils/asyncHandler.js";

// Registration controller.
export const register = asyncHandler(async (req, res) => {
  const user = await registerUser(req.body);

  res.status(201).json({
    success: true,
    message: "Registration successful",
    data: {
      user,
    },
  });
});

// Login controller.
export const login = asyncHandler(async (req, res) => {
  const result = await loginUser(req.body);

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: result,
  });
});

export const getCurrentUser = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    message: "Current user retrieved successfully",
    data: {
      user: req.user,
    },
  });
});

export const refresh = asyncHandler(async (req, res) => {
  const result = await refreshUserToken(req.body.refreshToken);

  res.status(200).json({
    success: true,
    message: "Tokens refreshed successfully",
    data: result,
  });
});

export const logout = asyncHandler(async (req, res) => {
  await logoutUser(req.user.id, req.body.refreshToken);

  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
});