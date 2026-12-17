import { z } from "zod";

export const createAnswerSchema = z
  .object({
    content: z.string().trim().min(10).max(10000),
  })
  .strict();

export const updateAnswerSchema = z
  .object({
    content: z.string().trim().min(10).max(10000),
  })
  .strict();

  