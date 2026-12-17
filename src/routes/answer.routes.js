import express from "express";

import {
  createAnswerController,
  getAnswersController,
  updateAnswerController,
  deleteAnswerController,
  acceptAnswerController,
} from "../controllers/answer.controller.js";

import { authenticate } from "../middlewares/auth.middleware.js";
import validateBody from "../middlewares/validate.middleware.js";

import {
  createAnswerSchema,
  updateAnswerSchema,
} from "../validators/answer.validator.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Answers
 *   description: Answer management endpoints
 */

/**
 * @swagger
 * /questions/{questionId}/answers:
 *   post:
 *     summary: Create an answer for a question
 *     tags: [Answers]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: questionId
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
 *                 example: JavaScript is a programming language used to make web pages interactive.
 *     responses:
 *       201:
 *         description: Answer created successfully
 *       400:
 *         description: Invalid answer data
 *       401:
 *         description: Authentication required
 *       404:
 *         description: Question not found
 */
router.post(
  "/questions/:questionId/answers",
  authenticate,
  validateBody(createAnswerSchema),
  createAnswerController,
);

/**
 * @swagger
 * /questions/{questionId}/answers:
 *   get:
 *     summary: Get all answers for a question
 *     tags: [Answers]
 *     parameters:
 *       - in: path
 *         name: questionId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the question
 *     responses:
 *       200:
 *         description: Answers retrieved successfully
 *       404:
 *         description: Question not found
 */
router.get("/questions/:questionId/answers", getAnswersController);

/**
 * @swagger
 * /answers/{answerId}:
 *   patch:
 *     summary: Update an answer
 *     tags: [Answers]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: answerId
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
 *                 example: JavaScript is a high-level programming language.
 *     responses:
 *       200:
 *         description: Answer updated successfully
 *       400:
 *         description: Invalid answer data
 *       401:
 *         description: Authentication required
 *       403:
 *         description: You cannot update another user's answer
 *       404:
 *         description: Answer not found
 */
router.patch(
  "/answers/:answerId",
  authenticate,
  validateBody(updateAnswerSchema),
  updateAnswerController,
);

/**
 * @swagger
 * /answers/{answerId}:
 *   delete:
 *     summary: Delete an answer
 *     tags: [Answers]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: answerId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the answer
 *     responses:
 *       200:
 *         description: Answer deleted successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: You cannot delete another user's answer
 *       404:
 *         description: Answer not found
 */
router.delete("/answers/:answerId", authenticate, deleteAnswerController);

/**
 * @swagger
 * /answers/{answerId}/accept:
 *   patch:
 *     summary: Accept an answer
 *     description: Allows the author of a question to accept an answer to that question.
 *     tags: [Answers]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: answerId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the answer to accept
 *     responses:
 *       200:
 *         description: Answer accepted successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Only the question author can accept an answer
 *       404:
 *         description: Answer or question not found
 */
router.patch("/answers/:answerId/accept", authenticate, acceptAnswerController);

export default router;
