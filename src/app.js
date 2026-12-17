import express from "express";
import helmet from "helmet";
import cors from "cors";

import { env } from "./config/env.js";

import apiRoutes from "./routes/index.js";

import {
  notFoundHandler,
  errorHandler,
} from "./middlewares/error.middleware.js";

import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";

// Create Express application
const app = express();

// ================================
// GLOBAL MIDDLEWARES
// ================================

// Security headers
app.use(helmet());

// Configure CORS
app.use(
  cors({
    origin: env.CLIENT_URL || "http://localhost:3000",
    credentials: true,
  }), //env.CLIENT_URL: reads your frontend URL
);

// Parse incoming JSON requests
app.use(express.json({ limit: "10kb" }));

// Parse URL-encoded data
app.use(express.urlencoded({ extended: true }));



// ================================
// API ROUTES
// ================================

app.use("/api/v1", apiRoutes);

// ================================
// ERROR HANDLING
// ================================
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Handle unknown routes
app.use(notFoundHandler);

// Centralized error handler
app.use(errorHandler);

export default app;
