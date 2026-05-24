# Rate limiting

Formli uses **two layers** of rate limiting for auth: Express on the refresh route, and tRPC middleware on auth mutations. Both use in-memory counters (fine for a single API instance; use Redis for multi-instance production).

## Do we need `await` in the tRPC rate-limit middleware?

**On `checkRateLimit` — no.** It is synchronous (only updates a `Map` in memory). There is no I/O.

**On `next()` — yes** (or return the promise directly). The handler must wait for the procedure to finish.

Current implementation in [`packages/trpc/server/trpc.ts`](../packages/trpc/server/trpc.ts):

```ts
return publicProcedure.use(async ({ ctx, next, input, path }) => {
  checkRateLimit(key, options.limit, options.windowMs); // sync — no await
  return await next(); // async — await (or `return next()`)
});
```

If limits were backed by Redis later, `checkRateLimit` would become `async` and you would `await checkRateLimit(...)`.

## How keys are built (tRPC)

Format:

```text
{keyPrefix}:{clientIp}:{procedurePath}[:{optionalSuffix}]
```

- **IP** comes from `req.ip` on the tRPC context ([`packages/trpc/server/context.ts`](../packages/trpc/server/context.ts)); `trust proxy` is enabled on the API app when behind a reverse proxy.
- **Suffix** is used for email-sensitive endpoints so limits apply per IP **and** per email (body field), not in the URL.

When the limit is exceeded, the API returns tRPC error code `TOO_MANY_REQUESTS` with message: `Too many requests. Please try again later.`

## Limits reference

### tRPC — [`packages/trpc/server/routes/auth/route.ts`](../packages/trpc/server/routes/auth/route.ts)

| Procedure | Key prefix | Max requests | Window | Key suffix |
|-----------|------------|--------------|--------|------------|
| `createUserWithEmailAndPassword` (signup) | `signup` | **5** | 1 hour | — (IP + path only) |
| `signInUserWithEmailAndPassword` (login) | `signIn` | **10** | 15 minutes | — |
| `verifyEmailWithToken` | `verifyEmail` | **20** | 1 hour | — |
| `resendVerificationEmail` | `resendVerification` | **3** | 1 hour | email from request **body** |
| `requestPasswordReset` | `requestPasswordReset` | **3** | 1 hour | email from request **body** |
| `resetPasswordWithToken` | `resetPassword` | **20** | 1 hour | — |

**Not rate-limited:** `getSupportedAuthenticationProviders` (read-only, low risk).

Time constants use [`packages/services/utils/time.ts`](../packages/services/utils/time.ts) (`ONE_HOUR_MS`, `ONE_MINUTE_MS`, etc.).

### Express — [`apps/api/src/server.ts`](../apps/api/src/server.ts)

| Route | Max requests | Window |
|-------|--------------|--------|
| `POST /auth/refresh` | **30** | 15 minutes |

Used by Next.js proxy refresh and the client `authRetryLink` when access tokens expire.

## Implementation files

| File | Role |
|------|------|
| [`packages/trpc/server/middleware/rate-limit.ts`](../packages/trpc/server/middleware/rate-limit.ts) | In-memory store + `checkRateLimit` |
| [`packages/trpc/server/trpc.ts`](../packages/trpc/server/trpc.ts) | `rateLimitedProcedure()` wrapper |
| [`apps/api/src/server.ts`](../apps/api/src/server.ts) | `express-rate-limit` on `/auth/refresh` |

## Production notes

- **Single process:** In-memory limits work as documented.
- **Multiple replicas:** Each instance has its own counter; effective limit is roughly `limit × instance count`. Move to a shared store (e.g. Redis + `rate-limiter-flexible`) for strict global caps.
- **NAT / mobile carriers:** Many users can share one IP; per-IP limits may feel tight on login/signup.
- **Email suffix:** Prevents one IP from spamming many different addresses on resend/forgot-password; legitimate users on shared Wi‑Fi are still capped per email.

## Changing limits

1. Edit values in `auth/route.ts` (tRPC) or `server.ts` (refresh).
2. Redeploy the API — no migration required.
3. Update this document so limits stay in sync.
