import express from "express";

import {
  register,
  login,
  getCurrentUser,
} from "../controllers/auth.controller.js";

import validateBody from "../middlewares/validate.middleware.js";

import { authenticate } from "../middlewares/auth.middleware.js";

import {
  registerLimiter,
  loginLimiter,
} from "../middlewares/rateLimit.middleware.js";

import { refresh } from "../controllers/auth.controller.js";

import {
  registerSchema,
  loginSchema,
  refreshTokenSchema,
} from "../validators/auth.validator.js";
import { logout } from "../controllers/auth.controller.js";


const router = express.Router();


/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *                 example: Amina Hassan
 *               email:
 *                 type: string
 *                 example: amina@example.com
 *               password:
 *                 type: string
 *                 example: StrongPassword123
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Validation error
 *       409:
 *         description: Email already exists
 */


// Registration
router.post(
  "/register",
  registerLimiter,
  validateBody(registerSchema),
  register,
);




/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Log in to KnowledgeHub
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: amina@example.com
 *               password:
 *                 type: string
 *                 example: StrongPassword123
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid credentials
 */


// Login
router.post("/login", loginLimiter, validateBody(loginSchema), login);

// Protected current-user endpoint
router.get("/me", authenticate, getCurrentUser);

router.post("/refresh", validateBody(refreshTokenSchema), refresh);

router.post(
  "/logout",
  authenticate,
  validateBody(refreshTokenSchema),
  logout
);


export default router;
