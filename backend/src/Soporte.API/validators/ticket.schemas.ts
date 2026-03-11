import { z } from "zod";

export const createTicketSchema = z.object({
  product_id: z.string().uuid("product_id must be a valid UUID"),
  subject: z
    .string()
    .min(3, "Subject must have at least 3 characters")
    .max(200, "Subject must have at most 200 characters"),
  description: z
    .string()
    .max(1000, "Description must have at most 1000 characters")
    .optional(),
  type: z.enum(["INCIDENT", "REQUEST"]),
  impact: z.enum(["LOW", "MEDIUM", "HIGH"]),
});

export const updateTicketStatusSchema = z.object({
  status: z.enum(["OPEN", "IN_PROGRESS", "CLOSED"]),
});