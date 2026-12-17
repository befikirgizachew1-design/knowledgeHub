import express from "express";

import {
  voteQuestionController,
  voteAnswerController,
} from "../controllers/vote.controller.js";

import { authenticate } from "../middlewares/auth.middleware.js";
import validateBody from "../middlewares/validate.middleware.js";
import { voteSchema } from "../validators/vote.validator.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Votes
 *   description: Voting endpoints for questions and answers
 */

/**
 * @swagger
 * /questions/{questionId}/vote:
 *   post:
 *     summary: Vote on a question
 *     tags: [Votes]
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
 *               - type
 *             properties:
 *               type:
 *                 type: string
 *                 enum:
 *                   - UPVOTE
 *                   - DOWNVOTE
 *                 example: UPVOTE
 *     responses:
 *       200:
 *         description: Question vote recorded or updated successfully
 *       400:
 *         description: Invalid vote type
 *       401:
 *         description: Authentication required
 *       404:
 *         description: Question not found
 */
router.post(
  "/questions/:questionId/vote",
  authenticate,
  validateBody(voteSchema),
  voteQuestionController,
);

/**
 * @swagger
 * /answers/{answerId}/vote:
 *   post:
 *     summary: Vote on an answer
 *     tags: [Votes]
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
 *               - type
 *             properties:
 *               type:
 *                 type: string
 *                 enum:
 *                   - UPVOTE
 *                   - DOWNVOTE
 *                 example: UPVOTE
 *     responses:
 *       200:
 *         description: Answer vote recorded or updated successfully
 *       400:
 *         description: Invalid vote type
 *       401:
 *         description: Authentication required
 *       404:
 *         description: Answer not found
 */
router.post(
  "/answers/:answerId/vote",
  authenticate,
  validateBody(voteSchema),
  voteAnswerController,
);

export default router;
