import { PrismaClient } from "@prisma/client";

// Create one Prisma Client instance
const prisma = new PrismaClient();

// Export it for the entire application
export default prisma;


