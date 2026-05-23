import { z, zodUndefinedModel } from "../../schema";
import { userService } from "../../services";
import {
  createUserWithEmailAndPasswordInputSchema,
  createUserWithEmailAndPasswordOutputSchema,
  getAuthenticationMethodOutputSchema,
  signInUserWithEmailAndPasswordInputSchema,
  signInUserWithEmailAndPasswordOutputSchema,
  verifyEmailWithTokenInputSchema,
  verifyEmailWithTokenOutputSchema,
  resendVerificationEmailInputSchema,
  resendVerificationEmailOutputSchema,
  requestPasswordResetInputSchema,
  requestPasswordResetOutputSchema,
  resetPasswordWithTokenInputSchema,
  resetPasswordWithTokenOutputSchema,
} from "@repo/services/user/model";
import { publicProcedure, router } from "../../trpc";
import { generatePath } from "../../utils/path-generator";
import { setAuthCookies } from "../../utils/cookie";

const TAGS = ["Authentication"];
const getPath = generatePath("/authentication");

export const authRouter = router({
  getSupportedAuthenticationProviders: publicProcedure
    .meta({ openapi: { method: "GET", path: getPath("/supported-providers"), tags: TAGS } })
    .input(zodUndefinedModel)
    .output(z.readonly(z.array(getAuthenticationMethodOutputSchema)))
    .query(async () => {
      const supportedMethods = await userService.getAuthenticationMethods();
      return supportedMethods;
    }),

  createUserWithEmailAndPassword: publicProcedure
    .meta({
      openapi: { method: "POST", path: getPath("/create-with-email-and-password"), tags: TAGS },
    })
    .input(createUserWithEmailAndPasswordInputSchema)
    .output(createUserWithEmailAndPasswordOutputSchema)
    .mutation(async ({ input }) => {
      const { fullName, email, password } = input;
      const { id } = await userService.createUserWithEmailAndPassword({
        fullName,
        email,
        password,
      });
      return { id };
    }),


  signInUserWithEmailAndPassword: publicProcedure
    .meta({
      openapi: { method: "POST", path: getPath("/login-with-email-and-password"), tags: TAGS },
    })
    .input(signInUserWithEmailAndPasswordInputSchema)
    .output(signInUserWithEmailAndPasswordOutputSchema)
    .mutation(async ({ input, ctx }) => {
      const { email, password } = input;
      const { id, accessToken, refreshToken } = await userService.signInUserWithEmailAndPassword({
        email,
        password,
      });
      setAuthCookies(ctx, accessToken, refreshToken);
      return { id };
    }),

  verifyEmailWithToken: publicProcedure
    .meta({
      openapi: { method: "POST", path: getPath("/verify-email"), tags: TAGS },
    })
    .input(verifyEmailWithTokenInputSchema)
    .output(verifyEmailWithTokenOutputSchema)
    .mutation(async ({ input }) => {
      const { id } = await userService.verifyEmailWithToken(input);
      return { id };
    }),

  resendVerificationEmail: publicProcedure
    .meta({
      openapi: { method: "POST", path: getPath("/resend-verification-email"), tags: TAGS },
    })
    .input(resendVerificationEmailInputSchema)
    .output(resendVerificationEmailOutputSchema)
    .mutation(async ({ input }) => {
      return await userService.resendVerificationEmail(input);
    }),

  requestPasswordReset: publicProcedure
    .meta({
      openapi: { method: "POST", path: getPath("/request-password-reset"), tags: TAGS },
    })
    .input(requestPasswordResetInputSchema)
    .output(requestPasswordResetOutputSchema)
    .mutation(async ({ input }) => {
      return await userService.requestPasswordReset(input);
    }),

  resetPasswordWithToken: publicProcedure
    .meta({
      openapi: { method: "POST", path: getPath("/reset-password"), tags: TAGS },
    })
    .input(resetPasswordWithTokenInputSchema)
    .output(resetPasswordWithTokenOutputSchema)
    .mutation(async ({ input }) => {
      return await userService.resetPasswordWithToken(input);
    }),
});
