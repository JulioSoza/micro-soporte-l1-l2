import { z } from "zod";

export const registerUserSchema = z.object({
  full_name: z
    .string()
    .min(3, "Full name must have at least 3 characters")
    .max(150, "Full name must have at most 150 characters"),
  email: z
    .string()
    .email("Email is not valid")
    .max(150, "Email must have at most 150 characters"),
  password: z
    .string()
    .min(8, "Password must have at least 8 characters")
    .max(100, "Password must have at most 100 characters"),
  role: z.enum(["L1", "L2"]),
});

export const loginUserSchema = z.object({
  email: z
    .string()
    .email("Email is not valid")
    .max(150, "Email must have at most 150 characters"),
  password: z
    .string()
    .min(8, "Password must have at least 8 characters")
    .max(100, "Password must have at most 100 characters"),
});