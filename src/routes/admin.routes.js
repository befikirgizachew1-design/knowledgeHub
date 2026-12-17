import express from "express";

import {
  getAllUsersController,
  getUserByIdController,
  blockUserController,
  unblockUserController,
  deleteUserController,
  getDashboardStatsController,
} from "../controllers/admin.controller.js";

import { authenticate } from "../middlewares/auth.middleware.js";
import authorizeRoles from "../middlewares/role.middleware.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Administration
 *   description: Administrator management endpoints
 */

// All admin routes require authentication and ADMIN role.
router.use(authenticate);
router.use(authorizeRoles("ADMIN"));

/**
 * @swagger
 * /admin/stats:
 *   get:
 *     summary: Get dashboard statistics
 *     description: Returns platform statistics. Accessible only to administrators.
 *     tags: [Administration]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard statistics retrieved successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Administrator permission required
 */
router.get("/stats", getDashboardStatsController);

/**
 * @swagger
 * /admin/users:
 *   get:
 *     summary: Get all users
 *     description: Retrieves all registered users. Accessible only to administrators.
 *     tags: [Administration]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Users retrieved successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Administrator permission required
 */
router.get("/users", getAllUsersController);

/**
 * @swagger
 * /admin/users/{id}:
 *   get:
 *     summary: Get a user by ID
 *     tags: [Administration]
 *     security:
 *       - bearerAuth: []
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
 *         description: User retrieved successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Administrator permission required
 *       404:
 *         description: User not found
 */
router.get("/users/:id", getUserByIdController);

/**
 * @swagger
 * /admin/users/{id}/block:
 *   patch:
 *     summary: Block a user
 *     description: Blocks a user's account.
 *     tags: [Administration]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the user to block
 *     responses:
 *       200:
 *         description: User blocked successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Administrator permission required or operation not allowed
 *       404:
 *         description: User not found
 */
router.patch("/users/:id/block", blockUserController);

/**
 * @swagger
 * /admin/users/{id}/unblock:
 *   patch:
 *     summary: Unblock a user
 *     description: Restores a blocked user's account.
 *     tags: [Administration]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the user to unblock
 *     responses:
 *       200:
 *         description: User unblocked successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Administrator permission required
 *       404:
 *         description: User not found
 */
router.patch("/users/:id/unblock", unblockUserController);

/**
 * @swagger
 * /admin/users/{id}:
 *   delete:
 *     summary: Delete a user
 *     description: Permanently deletes a user account. Accessible only to administrators.
 *     tags: [Administration]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the user to delete
 *     responses:
 *       200:
 *         description: User deleted successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Administrator permission required or operation not allowed
 *       404:
 *         description: User not found
 */
router.delete("/users/:id", deleteUserController);

export default router;
