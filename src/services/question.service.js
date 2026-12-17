import prisma from "../config/prisma.js";

import ApiError from "../utils/ApiError.js";

import { getPaginationOptions } from "../utils/pagination.js";

export const createQuestion = async (questionData, userId) => {
  const { title, description, tags } = questionData;

  const uniqueTags = [...new Set(tags.map((tag) => tag.trim().toLowerCase()))];

  return prisma.$transaction(async (tx) => {
    const question = await tx.question.create({
      data: {           
       title,
       description,
       authorId: userId,
     },
    });

    for (const tagName of uniqueTags) {
      const slug = tagName.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

      const tag = await tx.tag.upsert({
        where: { slug },
        update: {},
        create: {
          name: tagName,
          slug,
        },
      });

      await tx.questionTag.create({
        data: {
          questionId: question.id,
          tagId: tag.id,
        },
      });
    }

    return tx.question.findUnique({
      where: { id: question.id },
      include: {
        tags: {
          include: {
            tag: true,
          },
        },
      },
    });
  });
};


export const getAllQuestions = async (query) => {
  const { page, limit, skip, sortBy, order } = getPaginationOptions(query);

  const [questions, totalQuestions] = await prisma.$transaction([
    prisma.question.findMany({
      skip,
      take: limit,
      orderBy: {
        [sortBy]: order,
      },
      select: {
        id: true,
        title: true,
        description: true,
        viewCount: true,
        authorId: true,
        createdAt: true,
        updatedAt: true,
      },
    }),

    prisma.question.count(),
  ]);

  return {
    questions,
    pagination: {
      currentPage: page,
      pageSize: limit,
      totalQuestions,
      totalPages: Math.ceil(totalQuestions / limit),
      hasNextPage: page * limit < totalQuestions,
      hasPreviousPage: page > 1,
    },
  };
};


// Get one question by ID
export const getQuestionById = async (questionId) => {
  const question = await prisma.question.findUnique({
    where: {
      id: questionId,
    },
    select: {
      id: true,
      title: true,
      description: true,
      authorId: true,
      viewCount: true,
      createdAt: true,
      updatedAt: true,

      author: {
        select: {
          id: true,
          name: true,
          reputation: true,
        },
      },

      answers: {
        select: {
          id: true,
          content: true,
          authorId: true,
          createdAt: true,
        },
      },
    },
  });

  if (!question) {
    throw new ApiError(404, "Question not found");
  }

  return question;
};

export const updateQuestion = async (questionId, userId, updates) => {
  // Step 1: Find the question
  const question = await prisma.question.findUnique({
    where: {
      id: questionId,
    },
  });

  // Step 2: Check if the question exists
  if (!question) {
    throw new ApiError(404, "Question not found");
  }

  // Step 3: Check ownership
  if (question.authorId !== userId) {
    throw new ApiError(403, "You can only update your own questions");
  }

  // Step 4: Prepare updated fields
  const data = {};

  if (updates.title !== undefined) {
    data.title = updates.title;
  }

  if (updates.description !== undefined) {
    data.description = updates.description;
  }

  // Step 5: Update the question
  const updatedQuestion = await prisma.question.update({
    where: {
      id: questionId,
    },
    data,
    select: {
      id: true,
      title: true,
      description: true,
      authorId: true,
      viewCount: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  // Step 6: Return the updated question
  return updatedQuestion;
};

export const deleteQuestion = async (questionId, userId) => {
  // Step 1: Find the question using its ID
  const question = await prisma.question.findUnique({
    where: {
      id: questionId,
    },
  });

  // Step 2: Check whether the question exists
  if (!question) {
    throw new ApiError(404, "Question not found");
  }

  // Step 3: Check whether the logged-in user owns the question
  if (question.authorId !== userId) {
    throw new ApiError(403, "You can only delete your own questions");
  }

  // Step 4: Delete the question from the database
  await prisma.question.delete({
    where: {
      id: questionId,
    },
  });

  // Step 5: Return a success result
  return {
    id: questionId,
    message: "Question deleted successfully",
  };
};


export const searchQuestions = async (keyword) => {
  const questions = await prisma.question.findMany({
    where: {
      OR: [
        {
          title: {
            contains: keyword,
            mode: "insensitive",
          },
        },
        {
          description: {
            contains: keyword,
            mode: "insensitive",
          },
        },
      ],
    },
    orderBy: {
      createdAt: "desc",
    },
    select: {
      id: true,
      title: true,
      description: true,
      authorId: true,
      viewCount: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return questions;
};

