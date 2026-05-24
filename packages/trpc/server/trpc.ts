import { initTRPC } from "@trpc/server";
import { OpenApiMeta } from "trpc-to-openapi";

import { createContext } from "./context";
import {
  buildRateLimitKey,
  checkRateLimit,
  type RateLimitOptions,
} from "./middleware/rate-limit";
import { formatTrpcErrorShape, serviceErrorMiddleware } from "./utils/errors";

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
