import { initTRPC, TRPCError } from "@trpc/server";
import { OpenApiMeta } from "trpc-to-openapi";

import { ZodError } from "zod";

import { createContext } from "./context";

export const tRPCContext = initTRPC.meta<OpenApiMeta>().context<typeof createContext>().create({
  errorFormatter(opts) {
    const { shape, error } = opts;
    return {
      ...shape,
      data: {
        ...shape.data,
        zodError:
          error.cause instanceof ZodError ? error.cause.flatten() : null,
      },
      message:
        error.cause instanceof ZodError
          ? error.cause.issues[0]?.message || error.message
          : error.message,
    };
  },
});

export const router = tRPCContext.router;

export const publicProcedure = tRPCContext.procedure;
