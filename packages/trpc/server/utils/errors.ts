import { TRPCError } from "@trpc/server";
import { ZodError } from "zod";

export function getZodErrorMessage(error: ZodError): string {
  const first = error.issues[0];
  return first?.message ?? "Invalid input";
}

export function formatTrpcErrorShape<TShape extends { message: string; data: unknown }>({
  shape,
  error,
}: {
  shape: TShape;
  error: { cause?: unknown };
}): TShape {
  if (error.cause instanceof ZodError) {
    return {
      ...shape,
      message: getZodErrorMessage(error.cause),
      data: {
        ...(shape.data as object),
        zodError: error.cause.flatten(),
      },
    };
  }

  if (error.cause instanceof Error && error.cause.message) {
    return {
      ...shape,
      message: error.cause.message,
    };
  }

  return shape;
}

/** Maps service-layer `throw new Error(...)` to client-safe TRPC errors with readable messages. */
export const serviceErrorMiddleware = async <T>({
  next,
}: {
  next: () => Promise<T>;
}) => {
  try {
    return await next();
  } catch (err) {
    if (err instanceof TRPCError) {
      throw err;
    }
    if (err instanceof Error) {
      throw new TRPCError({
        code: "BAD_REQUEST",
        message: err.message,
        cause: err,
      });
    }
    throw err;
  }
};
