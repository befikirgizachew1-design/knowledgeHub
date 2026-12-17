import express from "express";

import {
  createQuestionController,
  getAllQuestionsController,
  getQuestionByIdController,
  updateQuestionController,
  deleteQuestionController,
  searchQuestionsController,
} from "../controllers/question.controller.js";

import { authenticate } from "../middlewares/auth.middleware.js";
import validateBody from "../middlewares/validate.middleware.js";


import {
  createQuestionSchema,
  updateQuestionSchema,
} from "../validators/question.validator.js";


const router = express.Router();



// Get all questions
router.get("/", getAllQuestionsController);


/**
 * @swagger
 * /questions:
 *   post:
 *     summary: Create a question
 *     tags: [Questions]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *             properties:
 *               title:
 *                 type: string
 *                 example: How does JavaScript work?
 *               description:
 *                 type: string
 *                 example: I want to understand JavaScript fundamentals.
 *     responses:
 *       201:
 *         description: Question created successfully
 *       401:
 *         description: Authentication required
 */


// Create a question
router.post(
  "/",
  authenticate,
  validateBody(createQuestionSchema),
  createQuestionController,
);

router.get("/search", searchQuestionsController);

router.get("/:id", getQuestionByIdController);

router.patch(
  "/:id",
  authenticate,
  validateBody(updateQuestionSchema),
  updateQuestionController,
);



router.delete("/:id", authenticate, deleteQuestionController);




export default router;
