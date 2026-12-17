import prisma from "../config/prisma.js";
import ApiError from "../utils/ApiError.js";
import { updateReputationForVote } from "./reputation.service.js";

// Vote on a question
export const voteOnQuestion = async (questionId, userId, type) => {
  return prisma.$transaction(async (tx) => {
    const question = await tx.question.findUnique({
      where: { id: questionId },
      select: {
        id: true,
        authorId: true,
      },
    });

    if (!question) {
      throw new ApiError(404, "Question not found");
    }

    if (question.authorId === userId) {
      throw new ApiError(403, "You cannot vote on your own question");
    }

    const existingVote = await tx.vote.findUnique({
      where: {
        userId_questionId: {
          userId,
          questionId,
        },
      },
    });

    // If the user submits the same vote again, remove it.
   if (existingVote && existingVote.type === type) {
     await tx.vote.delete({
       where: { id: existingVote.id },
     });

     await updateReputationForVote(
       tx,
       question.authorId,
       existingVote.type,
       null,
     );

     return {
       message: "Vote removed successfully",
       vote: null,
     };
   }

    // If a vote already exists, change its type.
   if (existingVote) {
     const updatedVote = await tx.vote.update({
       where: { id: existingVote.id },
       data: { type },
     });

     await updateReputationForVote(
       tx,
       answer.authorId,
       existingVote.type,
       type,
     );

     return {
       message: "Vote updated successfully",
       vote: updatedVote,
     };
   }

    // Otherwise, create a new vote.
    const newVote = await tx.vote.create({
      data: {
        type,
        userId,
        questionId,
      },
    });

    await updateReputationForVote(tx, question.authorId, null, type);

    return {
      message: "Vote submitted successfully",
      vote: newVote,
    };

  });
};

// Vote on an answer
export const voteOnAnswer = async (answerId, userId, type) => {
  return prisma.$transaction(async (tx) => {
    const answer = await tx.answer.findUnique({
      where: { id: answerId },
      select: {
        id: true,
        authorId: true,
      },
    });

    if (!answer) {
      throw new ApiError(404, "Answer not found");
    }

    if (answer.authorId === userId) {
      throw new ApiError(403, "You cannot vote on your own answer");
    }

    const existingVote = await tx.vote.findUnique({
      where: {
        userId_answerId: {
          userId,
          answerId,
        },
      },
    });

    if (existingVote && existingVote.type === type) {
      await tx.vote.delete({
        where: { id: existingVote.id },
      });

      return {
        message: "Vote removed successfully",
        vote: null,
      };
    }

    if (existingVote) {
      const updatedVote = await tx.vote.update({
        where: { id: existingVote.id },
        data: { type },
      });

      return {
        message: "Vote updated successfully",
        vote: updatedVote,
      };
    }

    const newVote = await tx.vote.create({
      data: {
        type,
        userId,
        answerId,
      },
    });

    return {
      message: "Vote submitted successfully",
      vote: newVote,
    };
  });
};
