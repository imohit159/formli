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
  fullName: z.string().min(1).describe("Full name of the user"),
  email: z.email().describe("Email Address of the user"),
  password: z.string().min(8).describe("Password of the user"),
});
export type CreateUserWithEmailAndPasswordInputSchema = z.infer<
  typeof createUserWithEmailAndPasswordInputSchema
>;

export const createUserWithEmailAndPasswordOutputSchema = z.object({
  id: z.string().describe("id of the user created")
})




// auth code required
// export const createUserWithGoogleAuthInputSchema = z.object({
//   code: z.string(),
// });
// export type CreateUserWithGoogleAuthInputSchema = z.infer<
//   typeof createUserWithGoogleAuthInputSchema
// >;

// export const createUserWithGoogleAuthOutputSchema = z.object({
  
// })