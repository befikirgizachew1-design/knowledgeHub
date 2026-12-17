import asyncHandler from "../utils/asyncHandler.js";

import {
  createAnswer,
  getAnswersByQuestion,
  updateAnswer,
  deleteAnswer,
  acceptAnswer,
} from "../services/answer.service.js";

export const createAnswerController = asyncHandler(async (req, res) => {
  const answer = await createAnswer(
    req.params.questionId,
    req.user.id,
    req.body.content,
  );

  res.status(201).json({
    success: true,
    message: "Answer created successfully",
    data: { answer },
  });
});

export const getAnswersController = asyncHandler(async (req, res) => {
  const answers = await getAnswersByQuestion(req.params.questionId);

  res.status(200).json({
    success: true,
    message: "Answers retrieved successfully",
    results: answers.length,
    data: { answers },
  });
});

export const updateAnswerController = asyncHandler(async (req, res) => {
  const answer = await updateAnswer(
    req.params.answerId,
    req.user.id,
    req.body.content,
  );

  res.status(200).json({
    success: true,
    message: "Answer updated successfully",
    data: { answer },
  });
});

export const deleteAnswerController = asyncHandler(async (req, res) => {
  await deleteAnswer(req.params.answerId, req.user.id);

  res.status(200).json({
    success: true,
    message: "Answer deleted successfully",
  });
});

export const acceptAnswerController = asyncHandler(async (req, res) => {
  const question = await acceptAnswer(req.params.answerId, req.user.id);

  res.status(200).json({
    success: true,
    message: "Answer accepted successfully",
    data: { question },
  });
});