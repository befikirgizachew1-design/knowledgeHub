import { z } from "zod";

// Validate question creation
export const createQuestionSchema = z
  .object({
    title: z.string().trim().min(10).max(200),

    description: z.string().trim().min(20),

    tags: z.array(z.string().trim().min(1).max(30)).min(1).max(5),
  })
  .strict();

// Validate question updates
export const updateQuestionSchema = z
  .object({
    title: z.string().trim().min(10).max(200).optional(),
    description: z.string().trim().min(20).optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });
