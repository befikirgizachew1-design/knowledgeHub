import express from "express";

import {
  createQuestionCommentController,
  createAnswerCommentController,
  getQuestionCommentsController,
  getAnswerCommentsController,
} from "../controllers/comment.controller.js";

import { authenticate } from "../middlewares/auth.middleware.js";
import validateBody from "../middlewares/validate.middleware.js";

import { createCommentSchema } from "../validators/comment.validator.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Comments
 *   description: Comment management endpoints
 */

/**
 * @swagger
 * /questions/{id}/comments:
 *   post:
 *     summary: Create a comment on a question
 *     tags: [Comments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the question
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - content
 *             properties:
 *               content:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 2000
 *                 example: This is a very helpful question.
 *     responses:
 *       201:
 *         description: Comment created successfully
 *       400:
 *         description: Invalid comment data
 *       401:
 *         description: Authentication required
 *       404:
 *         description: Question not found
 */
router.post(
  "/questions/:id/comments",
  authenticate,
  validateBody(createCommentSchema),
  createQuestionCommentController,
);

/**
 * @swagger
 * /questions/{id}/comments:
 *   get:
 *     summary: Get all comments on a question
 *     tags: [Comments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the question
 *     responses:
 *       200:
 *         description: Comments retrieved successfully
 *       404:
 *         description: Question not found
 */
router.get("/questions/:id/comments", getQuestionCommentsController);

/**
 * @swagger
 * /answers/{id}/comments:
 *   post:
 *     summary: Create a comment on an answer
 *     tags: [Comments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the answer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - content
 *             properties:
 *               content:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 2000
 *                 example: Thank you for explaining this concept.
 *     responses:
 *       201:
 *         description: Comment created successfully
 *       400:
 *         description: Invalid comment data
 *       401:
 *         description: Authentication required
 *       404:
 *         description: Answer not found
 */
router.post(
  "/answers/:id/comments",
  authenticate,
  validateBody(createCommentSchema),
  createAnswerCommentController,
);

/**
 * @swagger
 * /answers/{id}/comments:
 *   get:
 *     summary: Get all comments on an answer
 *     tags: [Comments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the answer
 *     responses:
 *       200:
 *         description: Comments retrieved successfully
 *       404:
 *         description: Answer not found
 */
router.get("/answers/:id/comments", getAnswerCommentsController);

export default router;
