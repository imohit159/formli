import { z } from "zod";

const envSchema = z.object({
  GOOGLE_OAUTH_CLIENT_ID: z.string().describe("Google OAuth client id"),
  GOOGLE_OAUTH_CLIENT_SECRET: z.string().describe("Google OAuth client secret"),
  GOOGLE_OAUTH_REDIRECT_URI: z.string().describe("Google OAuth redirect uri"),
  JWT_SECRET_ACCESS: z.string().describe("JWT secret key for access token"),
  JWT_ACCESS_TOKEN_EXPIRY: z.string().describe("JWT access token expiry time").default("15m"),
  JWT_SECRET_REFRESH: z.string().describe("JWT secret key for refresh token"),
  JWT_REFRESH_TOKEN_EXPIRY: z.string().describe("JWT refresh token expiry time").default("7d"),


  SMTP_HOST: z.string().describe("SMTP host"),
  SMTP_PORT: z.string().default("587").describe("SMTP port"),
  SMTP_USER: z.string().optional().describe("SMTP username"),
  SMTP_PASS: z.string().optional().describe("SMTP password"),
  SMTP_FROM_NAME: z.string().describe("Email sender name"),
  SMTP_FROM_EMAIL: z.string().describe("Email sender address"),
  FRONTEND_URL: z.string().describe("Frontend URL for email links"),
});

function createEnv(env: NodeJS.ProcessEnv) {
  const safeParseResult = envSchema.safeParse(env);
  if (!safeParseResult.success) throw new Error(safeParseResult.error.message);
  return safeParseResult.data;
}

export const env = createEnv(process.env);
