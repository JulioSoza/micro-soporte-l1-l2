import { z } from "zod";

export const createCommentSchema = z.object({
  content: z
    .string()
    .min(1, "Content must have at least 1 character")
    .max(2000, "Content must have at most 2000 characters"),
});