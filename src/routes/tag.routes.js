import express from "express";

import { getAllTagsController } from "../controllers/tag.controller.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Tags
 *   description: Available question tags
 */

/**
 * @swagger
 * /tags:
 *   get:
 *     summary: Get all available tags
 *     tags: [Tags]
 *     responses:
 *       200:
 *         description: Tags retrieved successfully
 */
router.get("/", getAllTagsController);

export default router;
