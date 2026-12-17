import asyncHandler from "../utils/asyncHandler.js";

import {
  getAllUsers,
  getUserById,
  updateUserStatus,
  deleteUser,
  getDashboardStats,
} from "../services/admin.service.js";

export const getAllUsersController = asyncHandler(async (req, res) => {
  const users = await getAllUsers();

  res.status(200).json({
    success: true,
    results: users.length,
    data: users,
  });
});

export const getUserByIdController = asyncHandler(async (req, res) => {
  const user = await getUserById(req.params.id);

  res.status(200).json({
    success: true,
    data: user,
  });
});

export const blockUserController = asyncHandler(async (req, res) => {
  const user = await updateUserStatus(req.params.id, "BLOCKED");

  res.status(200).json({
    success: true,
    message: "User blocked successfully",
    data: user,
  });
});

export const unblockUserController = asyncHandler(async (req, res) => {
  const user = await updateUserStatus(req.params.id, "ACTIVE");

  res.status(200).json({
    success: true,
    message: "User unblocked successfully",
    data: user,
  });
});

export const deleteUserController = asyncHandler(async (req, res) => {
  const result = await deleteUser(req.params.id, req.user.id);

  res.status(200).json({
    success: true,
    message: result.message,
  });
});

export const getDashboardStatsController = asyncHandler(async (req, res) => {
  const stats = await getDashboardStats();

  res.status(200).json({
    success: true,
    data: stats,
  });
});
