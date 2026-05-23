import { z } from "zod";

export const getAuthenticationMethodOutputSchema = z.object({
  provider: z.enum(["GOOGLE_OAUTH", "EMAIL AND PASSWORD"]),
  displayName: z.string().optional(),
  displayText: z.string().optional(),
  authUrl: z.string().optional(),
});
export type GetAuthenticationMethodOutputSchema = z.infer<
  typeof getAuthenticationMethodOutputSchema
>;

// email pass and fullname required
export const createUserWithEmailAndPasswordInputSchema = z.object({
  fullName: z.string().min(1, "Full name is required").describe("Full name of the user"),
  email: z.email("Please enter a valid email").describe("Email Address of the user"),
  password: z.string().min(8, "Password must be at least 8 characters").describe("Password of the user"),
});
export type CreateUserWithEmailAndPasswordInputSchema = z.infer<
  typeof createUserWithEmailAndPasswordInputSchema
>;

export const createUserWithEmailAndPasswordOutputSchema = z.object({
  id: z.string().describe("id of the user created"),
});

export const loginUserWithEmailAndPasswordInputSchema = z.object({
  email: z.email("Please enter a valid email").describe("Email Address of the user"),
  password: z.string().min(8, "Password must be at least 8 characters").describe("Password of the user"),
});
export type LoginUserWithEmailAndPasswordInputSchema = z.infer<
  typeof loginUserWithEmailAndPasswordInputSchema
>;

export const loginUserWithEmailAndPasswordOutputSchema = z.object({
  id: z.string().describe("id of the logged in user"),
});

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
