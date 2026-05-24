import { TRPCError } from "@trpc/server";

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

const store = new Map<string, RateLimitEntry>();

export function checkRateLimit(key: string, limit: number, windowMs: number): void {
  const now = Date.now();
  const entry = store.get(key);

  if (!entry || now > entry.resetAt) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return;
  }

  if (entry.count >= limit) {
    throw new TRPCError({
      code: "TOO_MANY_REQUESTS",
      message: "Too many requests. Please try again later.",
    });
  }

  entry.count += 1;
}

export type RateLimitOptions = {
  keyPrefix: string;
  limit: number;
  windowMs: number;
  getKeySuffix?: (input: unknown) => string;
};

export function buildRateLimitKey(
  ctx: { ip: string },
  path: string,
  options: RateLimitOptions,
  input: unknown,
): string {
  const suffix = options.getKeySuffix?.(input) ?? "";
  return `${options.keyPrefix}:${ctx.ip}:${path}${suffix ? `:${suffix}` : ""}`;
}
