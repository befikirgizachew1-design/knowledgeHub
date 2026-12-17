import express from "express";

import authRoutes from "./auth.routes.js";
import userRoutes from "./user.routes.js";
import questionRoutes from "./question.routes.js";

import tagRoutes from "./tag.routes.js";

import answerRoutes from "./answer.routes.js";

import commentRoutes from "./comment.routes.js";

import voteRoutes from "./vote.routes.js";

import adminRoutes from "./admin.routes.js";

const router = express.Router();

// Health check
router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "KnowledgeHub API is running successfully",
    timestamp: new Date().toISOString(),
  });
});

// Authentication routes
router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/questions", questionRoutes);
router.use("/tags", tagRoutes);
router.use("/", answerRoutes);
router.use("/", commentRoutes);
router.use("/", voteRoutes);
router.use("/admin", adminRoutes);

export default router;
