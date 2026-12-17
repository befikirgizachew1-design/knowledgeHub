import asyncHandler from "../utils/asyncHandler.js";
import { voteOnQuestion, voteOnAnswer } from "../services/vote.service.js";

export const voteQuestionController = asyncHandler(async (req, res) => {
  const result = await voteOnQuestion(
    req.params.questionId,
    req.user.id,
    req.body.type,
  );

  res.status(200).json({
    success: true,
    ...result,
  });
});

export const voteAnswerController = asyncHandler(async (req, res) => {
  const result = await voteOnAnswer(
    req.params.answerId,
    req.user.id,
    req.body.type,
  );

  res.status(200).json({
    success: true,
    ...result,
  });
});
