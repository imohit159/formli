import {
  httpLink,
  httpBatchStreamLink,
  TRPCClientError,
  observable,
  type TRPCLink,
} from "@repo/trpc/client";
import type { ServerRouter } from "@repo/trpc/client";
import { env } from "~/env.js";

// ─── Transport link factory (unchanged) ─────────────────────────────────────

interface CreateTRPCHttpBatchClientClientOpts {
  enableStreaming?: boolean;
}

export const createTRPCHttpBatchClientClient = (opts?: CreateTRPCHttpBatchClientClientOpts) => {
  const c = opts?.enableStreaming ? httpBatchStreamLink : httpLink;
  return c({
    url: env.NEXT_PUBLIC_API_URL ?? "/trpc",
    fetch(url, options) {
      return fetch(url, {
        ...options,
        credentials: "include",
      });
    },
  });
};

// ─── Auth retry link ─────────────────────────────────────────────────────────

/** Singleton promise — deduplicates concurrent 401s so only one refresh fires */
let refreshTokenPromise: Promise<boolean> | null = null;

async function getNewAccessToken(): Promise<boolean> {
  if (refreshTokenPromise) return refreshTokenPromise;

  refreshTokenPromise = (async () => {
    try {
      const response = await fetch(`${env.NEXT_PUBLIC_API_URL}/auth/refresh`, {
        method: "POST",
        credentials: "include", // cookies sent automatically
      });
      return response.ok;
    } catch {
      return false;
    } finally {
      refreshTokenPromise = null;
    }
  })();

  return refreshTokenPromise;
}

/**
 * tRPC custom link — intercepts UNAUTHORIZED errors, silently refreshes the
 * access token via POST /auth/refresh, then retries the original operation.
 * Redirects to /login if refresh fails.
 */
export const authRetryLink = (): TRPCLink<ServerRouter> => {
  return () =>
    ({ next, op }) =>
      observable((observer) => {
        const unsubscribe = next(op).subscribe({
          next(value) {
            observer.next(value);
          },
          error(err) {
            const isUnauthorized =
              err instanceof TRPCClientError &&
              err.data?.code === "UNAUTHORIZED";

            if (!isUnauthorized) {
              observer.error(err);
              return;
            }

            getNewAccessToken().then((success) => {
              if (!success) {
                window.location.href = "/login";
                observer.error(err);
                return;
              }
              // Retry with the fresh access_token cookie now set
              next(op).subscribe(observer);
            });
          },
          complete() {
            observer.complete();
          },
        });

        return unsubscribe;
      });
};
