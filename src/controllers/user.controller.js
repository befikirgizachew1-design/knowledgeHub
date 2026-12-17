import asyncHandler from "../utils/asyncHandler.js";

import {
  getUserProfile,
  updateUserProfile,
  uploadUserProfileImage,
} from "../services/user.service.js";

export const getProfile = asyncHandler(async (req, res) => {
  const user = await getUserProfile(req.params.id);

  res.status(200).json({
    success: true,
    message: "User profile retrieved successfully",
    data: { user },
  });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const user = await updateUserProfile(req.user.id, req.body);

  res.status(200).json({
    success: true,
    message: "Profile updated successfully",
    data: { user },
  });
});


export const uploadProfileImageController = asyncHandler(async (req, res) => {
  const user = await uploadUserProfileImage(req.user.id, req.file);

  res.status(200).json({
    success: true,
    message: "Profile image uploaded successfully",
    data: user,
  });
});

