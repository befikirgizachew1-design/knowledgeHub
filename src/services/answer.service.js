import prisma from "../config/prisma.js";
import ApiError from "../utils/ApiError.js";

export const createAnswer = async (questionId, userId, content) => {
  const question = await prisma.question.findUnique({
    where: { id: questionId },
  });

  if (!question) {
    throw new ApiError(404, "Question not found");
  }

  const answer = await prisma.answer.create({
    data: {
      content: content,
      questionId: questionId,
      authorId: userId,
    },
    select: {
      id: true,
      content: true,
      questionId: true,
      authorId: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return answer;
};

export const getAnswersByQuestion = async (questionId) => {
  const question = await prisma.question.findUnique({
    where: { id: questionId },
    select: { id: true },
  });

  if (!question) {
    throw new ApiError(404, "Question not found");
  }

  return prisma.answer.findMany({
    where: { questionId },
    orderBy: {
      createdAt: "asc",
    },
    select: {
      id: true,
      body: true,
      questionId: true,
      authorId: true,
      createdAt: true,
      updatedAt: true,
    },
  });
};

export const updateAnswer = async (answerId, userId, content) => {
  const answer = await prisma.answer.findUnique({
    where: { id: answerId },
  });

  if (!answer) {
    throw new ApiError(404, "Answer not found");
  }

  if (answer.authorId !== userId) {
    throw new ApiError(403, "You can only update your own answers");
  }

  return prisma.answer.update({
    where: { id: answerId },
    data: {
      content: content,
    },
    select: {
      id: true,
      content: true,
      questionId: true,
      authorId: true,
      updatedAt: true,
    },
  });
};

export const deleteAnswer = async (answerId, userId) => {
  const answer = await prisma.answer.findUnique({
    where: { id: answerId },
  });

  if (!answer) {
    throw new ApiError(404, "Answer not found");
  }

  if (answer.authorId !== userId) {
    throw new ApiError(403, "You can only delete your own answers");
  }

  await prisma.answer.delete({
    where: { id: answerId },
  });

  return true;
};

export const acceptAnswer = async (answerId, userId) => {
  const answer = await prisma.answer.findUnique({
    where: { id: answerId },
    include: {
      question: true,
    },
  });

  if (!answer) {
    throw new ApiError(404, "Answer not found");
  }

  // Check who owns the question
  if (answer.question.authorId !== userId) {
    throw new ApiError(403, "Only the question owner can accept an answer");
  }

  // Check whether another answer has already been accepted
  if (
    answer.question.acceptedAnswerId &&
    answer.question.acceptedAnswerId !== answer.id
  ) {
    throw new ApiError(409, "Another answer has already been accepted");
  }

  // Save the accepted answer
  return prisma.question.update({
    where: {
      id: answer.questionId,
    },
    data: {
      acceptedAnswerId: answer.id,
    },
    select: {
      id: true,
      title: true,
      acceptedAnswerId: true,
    },
  });
};