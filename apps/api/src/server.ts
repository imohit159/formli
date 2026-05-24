import express from "express";
import { logger } from "@repo/logger";
import cors from "cors";

import * as trpcExpress from "@trpc/server/adapters/express";
import { generateOpenApiDocument, createOpenApiExpressMiddleware } from "trpc-to-openapi";
import { apiReference } from "@scalar/express-api-reference";

import { serverRouter, createContext } from "@repo/trpc/server";
import { sessionService } from "@repo/trpc/server/services";

import { ONE_MINUTE_MS, ONE_WEEK_MS } from "@repo/services/utils/time";
import { env } from "./env";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";

export const app = express();
app.set("trust proxy", 1);
const openApiDocument = generateOpenApiDocument(serverRouter, {
  title: "Formli OpenAPI",
  version: "1.0.0",
  baseUrl: env.BASE_URL.concat("/api"),
});

app.use(
  helmet({
    contentSecurityPolicy: false,
  }),
);

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);

app.use(cookieParser());
app.use(express.json());

app.use((req, res, next) => {
  logger.info(`[${req.method}] ${req.url}`);
  next();
});

app.get("/", (req, res) => {
  return res.json({ message: "Formli is up and running..." });
});

app.get("/health", (req, res) => {
  return res.json({ message: "Formli server is healthy", healthy: true });
});

logger.debug(`openapi.json: ${env.BASE_URL}/openapi.json`);
app.get("/openapi.json", (req, res) => {
  return res.json(openApiDocument);
});

logger.debug(`docs: ${env.BASE_URL}/docs`);
app.use("/docs", apiReference({ url: "/openapi.json" }));

// Plain Express route — outside tRPC — reads the refresh_token cookie,
// rotates the session, and sets fresh httpOnly cookies.
// Called by both Next.js middleware (server-side RSC refresh) and
// the client-side authRetryLink (reactive 401 recovery).
const refreshRateLimiter = rateLimit({
  windowMs: 15 * ONE_MINUTE_MS,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
});

app.post("/auth/refresh", refreshRateLimiter, async (req, res) => {
  const refreshToken = req.cookies["refresh_token"] as string | undefined;

  if (!refreshToken) {
    return res.status(401).json({ message: "No refresh token" });
  }

  try {
    const { accessToken, refreshToken: newRefreshToken } =
      await sessionService.rotateRefreshToken(refreshToken);

    const cookieOpts = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict" as const,
    };

    res.cookie("access_token", accessToken, {
      ...cookieOpts,
      maxAge: 15 * ONE_MINUTE_MS,
    });

    res.cookie("refresh_token", newRefreshToken, {
      ...cookieOpts,
      maxAge: ONE_WEEK_MS,
    });

    return res.status(200).json({ success: true });
  } catch {
    return res.status(401).json({ message: "Invalid or expired refresh token" });
  }
});

app.use(
  "/api",
  createOpenApiExpressMiddleware({
    router: serverRouter,
    createContext,
  }),
);

app.use(
  "/trpc",
  trpcExpress.createExpressMiddleware({
    router: serverRouter,
    createContext,
  }),
);

export default app;
