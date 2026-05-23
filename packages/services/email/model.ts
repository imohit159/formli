import { z } from "zod";

export const sendVerificationEmailInputSchema = z.object({
  email: z.email("Please enter a valid email"),
  token: z.string().min(1, "Token is required"),
});

export type SendVerificationEmailInputType = z.infer<
  typeof sendVerificationEmailInputSchema
>;

export const sendPasswordResetEmailInputSchema = z.object({
  email: z.email("Please enter a valid email"),
  token: z.string().min(1, "Token is required"),
});

export type SendPasswordResetEmailInputType = z.infer<
  typeof sendPasswordResetEmailInputSchema
>;
