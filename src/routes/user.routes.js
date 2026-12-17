import express from "express";

import {
  getProfile,
  updateProfile,
  uploadProfileImageController,
} from "../controllers/user.controller.js";

import { authenticate } from "../middlewares/auth.middleware.js";
import validateBody from "../middlewares/validate.middleware.js";

import { updateProfileSchema } from "../validators/user.validator.js";

import upload from "../middlewares/upload.middleware.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User profile management endpoints
 */

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Get a user's public profile
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the user
 *     responses:
 *       200:
 *         description: User profile retrieved successfully
 *       404:
 *         description: User not found
 */
router.get("/:id", getProfile);

/**
 * @swagger
 * /users/me:
 *   patch:
 *     summary: Update the authenticated user's profile
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 80
 *                 example: Befikir Gizachew
 *               bio:
 *                 type: string
 *                 maxLength: 500
 *                 example: Software developer interested in backend development.
 *             minProperties: 1
 *     responses:
 *       200:
 *         description: Profile updated successfully
 *       400:
 *         description: Invalid profile data
 *       401:
 *         description: Authentication required
 */
router.patch(
  "/me",
  authenticate,
  validateBody(updateProfileSchema),
  updateProfile,
);

/**
 * @swagger
 * /users/me/profile-image:
 *   patch:
 *     summary: Upload or update the authenticated user's profile image
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - image
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: Profile image file
 *     responses:
 *       200:
 *         description: Profile image uploaded successfully
 *       400:
 *         description: Invalid image or missing file
 *       401:
 *         description: Authentication required
 */
router.patch(
  "/me/profile-image",
  authenticate,
  upload.single("image"),
  uploadProfileImageController,
);

export default router;
