import prisma from "../config/prisma.js";
import ApiError from "../utils/ApiError.js";

export const createQuestionComment = async (questionId, userId, content) => {
  const question = await prisma.question.findUnique({
    where: { id: questionId },
    select: { id: true },
  });

  if (!question) {
    throw new ApiError(404, "Question not found");
  }

  return prisma.comment.create({
    data: {
      content,
      questionId,
      authorId: userId,
    },
    select: {
      id: true,
      content: true,
      questionId: true,
      answerId: true,
      authorId: true,
      createdAt: true,
    },
  });
};

export const createAnswerComment = async (answerId, userId, content) => {
  const answer = await prisma.answer.findUnique({
    where: { id: answerId },
    select: { id: true },
  });

  if (!answer) {
    throw new ApiError(404, "Answer not found");
  }

  return prisma.comment.create({
    data: {
      content,
      answerId,
      authorId: userId,
    },
    select: {
      id: true,
      content: true,
      questionId: true,
      answerId: true,
      authorId: true,
      createdAt: true,
    },
  });
};

export const getQuestionComments = async (questionId) => {
  const question = await prisma.question.findUnique({
    where: { id: questionId },
    select: { id: true },
  });

  if (!question) {
    throw new ApiError(404, "Question not found");
  }

  return prisma.comment.findMany({
    where: { questionId },
    orderBy: { createdAt: "asc" },
  });
};

export const getAnswerComments = async (answerId) => {
  const answer = await prisma.answer.findUnique({
    where: { id: answerId },
    select: { id: true },
  });

  if (!answer) {
    throw new ApiError(404, "Answer not found");
  }

  return prisma.comment.findMany({
    where: { answerId },
    orderBy: { createdAt: "asc" },
  });
};
