import { z } from "zod";

export const getAuthenticationMethodOutputSchema = z.object({
  provider: z.enum(["GOOGLE_OAUTH", "EMAIL_AND_PASSWORD"]),
  displayName: z.string().optional(),
  displayText: z.string().optional(),
  authUrl: z.string().optional(),
});
export type GetAuthenticationMethodOutputType = z.infer<
  typeof getAuthenticationMethodOutputSchema
>;


//* create user with email and password schemas
export const createUserWithEmailAndPasswordInputSchema = z.object({
  fullName: z.string().min(1, "Full name is required").describe("Full name of the user"),
  email: z.email("Please enter a valid email").describe("Email Address of the user"),
  password: z.string().min(8, "Password must be at least 8 characters").describe("Password of the user"),
});
export type CreateUserWithEmailAndPasswordInputType = z.infer<
  typeof createUserWithEmailAndPasswordInputSchema
>;

export const createUserWithEmailAndPasswordOutputSchema = z.object({
  message: z.string().describe("Confirmation message shown after signup"),
});

export type CreateUserWithEmailAndPasswordOutputType = z.infer<
  typeof createUserWithEmailAndPasswordOutputSchema
>;


//* sign in user with email and password schemas
export const signInUserWithEmailAndPasswordInputSchema = z.object({
  email: z.email("Please enter a valid email").describe("Email Address of the user"),
  password: z.string().min(8, "Password must be at least 8 characters").describe("Password of the user"),
});
export type SignInUserWithEmailAndPasswordInputType = z.infer<
  typeof signInUserWithEmailAndPasswordInputSchema
>;

export const signInUserWithEmailAndPasswordOutputSchema = z.object({
  id: z.string().describe("id of the logged in user"),
});

export type SignInUserWithEmailAndPasswordOutputType = z.infer<
  typeof signInUserWithEmailAndPasswordOutputSchema
>;


//* verify email with token schemas
export const verifyEmailWithTokenInputSchema = z.object({
  token: z.string().min(1, "Verification token is required"),
});
export type VerifyEmailWithTokenInputType = z.infer<
  typeof verifyEmailWithTokenInputSchema
>;

export const verifyEmailWithTokenOutputSchema = z.object({
  id: z.string().describe("id of the user whose email was verified"),
});
export type VerifyEmailWithTokenOutputType = z.infer<
  typeof verifyEmailWithTokenOutputSchema
>;


//* resend verification email schemas
export const resendVerificationEmailInputSchema = z.object({
  email: z.email("Please enter a valid email").describe("Email address to resend verification to"),
});
export type ResendVerificationEmailInputType = z.infer<
  typeof resendVerificationEmailInputSchema
>;

export const resendVerificationEmailOutputSchema = z.object({
  message: z.string().describe("Confirmation message shown to the user"),
});
export type ResendVerificationEmailOutputType = z.infer<
  typeof resendVerificationEmailOutputSchema
>;


//* forgot / reset password schemas
export const requestPasswordResetInputSchema = z.object({
  email: z.email("Please enter a valid email").describe("Email address for password reset"),
});
export type RequestPasswordResetInputType = z.infer<
  typeof requestPasswordResetInputSchema
>;

export const requestPasswordResetOutputSchema = z.object({
  message: z.string().describe("Confirmation message shown to the user"),
});
export type RequestPasswordResetOutputType = z.infer<
  typeof requestPasswordResetOutputSchema
>;

export const resetPasswordWithTokenInputSchema = z.object({
  token: z.string().min(1, "Reset token is required"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .describe("New password for the account"),
});
export type ResetPasswordWithTokenInputType = z.infer<
  typeof resetPasswordWithTokenInputSchema
>;

export const resetPasswordWithTokenOutputSchema = z.object({
  message: z.string().describe("Confirmation message after password reset"),
});
export type ResetPasswordWithTokenOutputType = z.infer<
  typeof resetPasswordWithTokenOutputSchema
>;


//* get logged in user schemas
export const getLoggedInUserOutputSchema = z.object({
  id: z.uuid(),
  fullName: z.string(),
  email: z.email(),
  emailVerifiedAt: z.date().nullable(),
  profileImageUrl: z.string().nullable(),
});
export type GetLoggedInUserOutputType = z.infer<typeof getLoggedInUserOutputSchema>;


//* generate user token payload schema
export const generateUserTokenPayload = z.object({
  id: z.uuid("Invalid user id").describe("uuid of the logged in user"),
})
export type GenerateUserTokenPayload = z.infer<
  typeof generateUserTokenPayload
>;

// auth code required
// export const createUserWithGoogleAuthInputSchema = z.object({
//   code: z.string(),
// });
// export type CreateUserWithGoogleAuthInputSchema = z.infer<
//   typeof createUserWithGoogleAuthInputSchema
// >;

// export const createUserWithGoogleAuthOutputSchema = z.object({

// })
