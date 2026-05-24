import { initTRPC, TRPCError } from "@trpc/server";
import { OpenApiMeta } from "trpc-to-openapi";

import { createContext } from "./context";
import {
  buildRateLimitKey,
  checkRateLimit,
  type RateLimitOptions,
} from "./middleware/rate-limit";
import { formatTrpcErrorShape, serviceErrorMiddleware } from "./utils/errors";
import { getAccessTokenCookie } from "./utils/cookie";
import { verifyAccessToken } from "@repo/services/session";

export const tRPCContext = initTRPC
  .meta<OpenApiMeta>()
  .context<typeof createContext>()
  .create({
    errorFormatter({ shape, error }) {
      return formatTrpcErrorShape({ shape, error });
    },
  });

export const router = tRPCContext.router;

export const publicProcedure = tRPCContext.procedure.use(serviceErrorMiddleware);

export function rateLimitedProcedure(options: RateLimitOptions) {
  return publicProcedure.use(async ({ ctx, next, input, path }) => {
    const key = buildRateLimitKey(ctx, path, options, input);
    checkRateLimit(key, options.limit, options.windowMs);
    return next();
  });
}

export const protectedProcedure = publicProcedure.use(async ({ ctx, next }) => {
  const accessToken = getAccessTokenCookie(ctx);
  if (!accessToken) {
    throw new TRPCError({ code: "UNAUTHORIZED", message: "Not authenticated" });
  }

  try {
    const { id: userId, sessionId } = verifyAccessToken(accessToken);
    return next({
      ctx: {
        ...ctx,
        userId,
        sessionId,
      },
    });
  } catch {
    throw new TRPCError({ code: "UNAUTHORIZED", message: "Invalid or expired access token" });
  }
});
