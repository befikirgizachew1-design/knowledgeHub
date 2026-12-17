import prisma from "../config/prisma.js";

export const getAllTags = async () => {
  return prisma.tag.findMany({
    orderBy: {
      name: "asc",
    },
  });
};
