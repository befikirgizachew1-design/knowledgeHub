import asyncHandler from "../utils/asyncHandler.js";

import {
  createQuestion,
  getAllQuestions,
  getQuestionById,
  updateQuestion,
  deleteQuestion,
  searchQuestions,
} from "../services/question.service.js";

export const createQuestionController = asyncHandler(async (req, res) => {
  const question = await createQuestion(req.body, req.user.id);

  res.status(201).json({
    success: true,
    message: "Question created successfully",
    data: { question },
  });
});


export const getAllQuestionsController = asyncHandler(async (req, res) => {
  const result = await getAllQuestions(req.query);

  res.status(200).json({
    success: true,
    data: result.questions,
    pagination: result.pagination,
  });
});


export const getQuestionByIdController = asyncHandler(async (req, res) => {
  const question = await getQuestionById(req.params.id);

  res.status(200).json({
    success: true,
    message: "Question retrieved successfully",
    data: { question },
  });
});

export const updateQuestionController = asyncHandler(async (req, res) => {
  const question = await updateQuestion(req.params.id, req.user.id, req.body);

  res.status(200).json({
    success: true,
    message: "Question updated successfully",
    data: question,
  });
});
export const deleteQuestionController = asyncHandler(async (req, res) => {
  const result = await deleteQuestion(req.params.id, req.user.id);

  res.status(200).json({
    success: true,
    message: result.message,
    data: {
      id: result.id,
    },
  });
});

export const searchQuestionsController = asyncHandler(async (req, res) => {
  const { keyword } = req.query;

  if (!keyword || !keyword.trim()) {
    throw new ApiError(400, "Search keyword is required");
  }

  const questions = await searchQuestions(keyword.trim());

  res.status(200).json({
    success: true,
    results: questions.length,
    data: questions,
  });
});
