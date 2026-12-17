import app from "./app.js";
import { env } from "./config/env.js";
import prisma from "./config/prisma.js";

const startServer = async () => {
  try {
    // Connect to PostgreSQL through Prisma.
    await prisma.$connect();

    console.log("Database connected successfully!");

    // Start the Express server.
    const server = app.listen(env.PORT, () => {
      console.log(`KnowledgeHub API running on port ${env.PORT}`);
      console.log(`Environment: ${env.NODE_ENV}`);
      console.log(`Health check: http://localhost:${env.PORT}/api/v1/health`);
    });

    // Gracefully shut down the server.
    const shutdown = async () => {
      console.log("Shutting down server...");

      server.close(async () => {
        await prisma.$disconnect();

        console.log("Database disconnected.");

        process.exit(0);
      });
    };

    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
  } catch (error) {
    console.error("Failed to start server:", error);

    await prisma.$disconnect();

    process.exit(1);
  }
};

startServer();
