import cloudinary from "../config/cloudinary.js";
import prisma from "../config/prisma.js";
import ApiError from "../utils/ApiError.js";

// Get a user's profile
export const getUserProfile = async (userId) => {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
      name: true,
      email: true,
      bio: true,
      profileImage: true,
      role: true,
      reputation: true,
      createdAt: true,
      isVerified: true,
    },
  });

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return user;
};

// Update a user's profile
export const updateUserProfile = async (userId, updates) => {
  const user = await prisma.user.update({
    where: {
      id: userId,
    },
    data: updates,
    select: {
      id: true,
      name: true,
      email: true,
      bio: true,
      profileImage: true,
      role: true,
      reputation: true,
      createdAt: true,
      isVerified: true,
    },
  });

  return user;
};


export const uploadUserProfileImage = async (userId, file) => {
  if (!file) {
    throw new ApiError(400, "Please select an image");
  }

  const imageUrl = await new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "knowledgehub/profile-images",
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          return reject(new ApiError(500, "Image upload failed"));
        }

        resolve(result.secure_url);
      },
    );

    uploadStream.end(file.buffer);
  });

  const user = await prisma.user.update({
    where: { id: userId },
    data: {
      profileImage: imageUrl,
    },
    select: {
      id: true,
      name: true,
      email: true,
      profileImage: true,
      reputation: true,
    },
  });

  return user;
};
