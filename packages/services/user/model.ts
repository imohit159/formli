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
  id: z.string().describe("id of the user created"),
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
