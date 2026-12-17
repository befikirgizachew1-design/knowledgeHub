import "dotenv/config";
import prisma from "../src/config/prisma.js";

// Initial tags for KnowledgeHub
const tags = [
  { name: "JavaScript", slug: "javascript" },
  { name: "Node.js", slug: "nodejs" },
  { name: "Python", slug: "python" },
  { name: "PostgreSQL", slug: "postgresql" },
  { name: "Prisma", slug: "prisma" },
  { name: "React", slug: "react" },
  { name: "Docker", slug: "docker" },
  { name: "JWT", slug: "jwt" },
];

async function main() {
  console.log("Starting database seeding...");

  await prisma.tag.createMany({
    data: tags,
    skipDuplicates: true,
  });
  //This sends the prepared tag information through Prisma Client to PostgreSQL.

  console.log("Tags inserted successfully!");
}

main()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
