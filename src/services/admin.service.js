import prisma from "../config/prisma.js";
import ApiError from "../utils/ApiError.js";

// Get all users
export const getAllUsers = async () => {
  return prisma.user.findMany({
    orderBy: {
      createdAt: "desc",
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
      reputation: true,
      isVerified: true,
      createdAt: true,
    },
  });
};

// Get one user
export const getUserById = async (userId) => {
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
      status: true,
      reputation: true,
      isVerified: true,
      createdAt: true,
    },
  });

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return user;
};

// Block or unblock a user
export const updateUserStatus = async (userId, status) => {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
      role: true,
    },
  });

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  if (user.role === "ADMIN") {
    throw new ApiError(403, "You cannot block an administrator");
  }

  return prisma.user.update({
    where: {
      id: userId,
    },
    data: {
      status,
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
    },
  });
};

// Delete a user
export const deleteUser = async (userId, requestingAdminId) => {
  if (userId === requestingAdminId) {
    throw new ApiError(403, "You cannot delete your own administrator account");
  }

  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
      role: true,
    },
  });

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  if (user.role === "ADMIN") {
    throw new ApiError(403, "You cannot delete another administrator");
  }

  await prisma.user.delete({
    where: {
      id: userId,
    },
  });

  return {
    message: "User deleted successfully",
  };
};

// Get platform statistics
export const getDashboardStats = async () => {
  const [
    totalUsers,
    activeUsers,
    blockedUsers,
    totalQuestions,
    totalAnswers,
    totalComments,
  ] = await prisma.$transaction([
    prisma.user.count(),
    prisma.user.count({
      where: {
        status: "ACTIVE",
      },
    }),
    prisma.user.count({
      where: {
        status: "BLOCKED",
      },
    }),
    prisma.question.count(),
    prisma.answer.count(),
    prisma.comment.count(),
  ]);

  return {
    totalUsers,
    activeUsers,
    blockedUsers,
    totalQuestions,
    totalAnswers,
    totalComments,
  };
};
