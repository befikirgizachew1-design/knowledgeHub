import asyncHandler from "../utils/asyncHandler.js";

import {
  createQuestionComment,
  createAnswerComment,
  getQuestionComments,
  getAnswerComments,
} from "../services/comment.service.js";

export const createQuestionCommentController = asyncHandler(
  async (req, res) => {
    const comment = await createQuestionComment(
      req.params.id,
      req.user.id,
      req.body.content,
    );

    res.status(201).json({
      success: true,
      message: "Comment added to question successfully",
      data: { comment },
    });
  },
);

export const createAnswerCommentController = asyncHandler(async (req, res) => {
  const comment = await createAnswerComment(
    req.params.id,
    req.user.id,
    req.body.content,
  );

  res.status(201).json({
    success: true,
    message: "Comment added to answer successfully",
    data: { comment },
  });
});

export const getQuestionCommentsController = asyncHandler(async (req, res) => {
  const comments = await getQuestionComments(req.params.id);

  res.status(200).json({
    success: true,
    message: "Question comments retrieved successfully",
    results: comments.length,
    data: { comments },
  });
});

export const getAnswerCommentsController = asyncHandler(async (req, res) => {
  const comments = await getAnswerComments(req.params.id);

  res.status(200).json({
    success: true,
    message: "Answer comments retrieved successfully",
    results: comments.length,
    data: { comments },
  });
});
