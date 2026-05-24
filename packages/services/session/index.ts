import crypto from "node:crypto";
import { db, eq, and, isNull, gt, ne, desc } from "@repo/database";
import { sessionsTable } from "@repo/database/schema";
import * as JWT from "jsonwebtoken";
import { env } from "../env";
import { generateRefreshTokenHash } from "../utils/hash";
import { ONE_WEEK_MS } from "../utils/time";
import type { AccessTokenPayload, ListSessionsOutputType } from "./model";

function signAccessToken(payload: AccessTokenPayload) {
  return JWT.sign(payload, env.JWT_SECRET_ACCESS, {
    expiresIn: env.JWT_ACCESS_TOKEN_EXPIRY as JWT.SignOptions["expiresIn"],
  });
}

export function verifyAccessToken(token: string): AccessTokenPayload {
  const payload = JWT.verify(token, env.JWT_SECRET_ACCESS) as JWT.JwtPayload;
  if (typeof payload.id !== "string" || typeof payload.sessionId !== "string") {
    throw new Error("Invalid access token");
  }
  return { id: payload.id, sessionId: payload.sessionId };
}

class SessionService {
  /**
   * Create a new session for the user.
   */
  public async createSession(userId: string) {
    const refreshToken = crypto.randomBytes(64).toString("hex");
    const refreshTokenHash = generateRefreshTokenHash(refreshToken);

    const [session] = await db
      .insert(sessionsTable)
      .values({
        userId,
        refreshTokenHash,
        expiresAt: new Date(Date.now() + ONE_WEEK_MS),
      })
      .returning({ id: sessionsTable.id });

    if (!session) {
      throw new Error("Failed to create session");
    }

    const accessToken = signAccessToken({ id: userId, sessionId: session.id });

    return { accessToken, refreshToken, sessionId: session.id };
  }

  /**
   * Rotate a refresh token — revoke the old session row and insert a new one.
   */
  public async rotateRefreshToken(refreshToken: string) {
    const refreshTokenHash = generateRefreshTokenHash(refreshToken);

    const result = await db
      .select()
      .from(sessionsTable)
      .where(
        and(
          eq(sessionsTable.refreshTokenHash, refreshTokenHash),
          isNull(sessionsTable.revokedAt),
          gt(sessionsTable.expiresAt, new Date()),
        ),
      );

    if (!result || result.length === 0) {
      throw new Error("Invalid or expired refresh token");
    }

    const oldSession = result[0]!;

    const newRefreshToken = crypto.randomBytes(64).toString("hex");
    const newRefreshTokenHash = generateRefreshTokenHash(newRefreshToken);

    const newSession = await db.transaction(async (tx) => {
      const [inserted] = await tx
        .insert(sessionsTable)
        .values({
          userId: oldSession.userId,
          refreshTokenHash: newRefreshTokenHash,
          expiresAt: new Date(Date.now() + ONE_WEEK_MS),
        })
        .returning({ id: sessionsTable.id });

      if (!inserted) {
        throw new Error("Failed to create session");
      }

      await tx
        .update(sessionsTable)
        .set({
          revokedAt: new Date(),
          replacedBy: inserted.id,
        })
        .where(eq(sessionsTable.id, oldSession.id));

      return inserted;
    });

    const accessToken = signAccessToken({
      id: oldSession.userId,
      sessionId: newSession.id,
    });

    return {
      accessToken,
      refreshToken: newRefreshToken,
      sessionId: newSession.id,
    };
  }

  /**
   * List sessions for a user (safe fields only).
   */
  public async listSessions(
    userId: string,
    currentSessionId?: string,
  ): Promise<ListSessionsOutputType> {
    const rows = await db
      .select({
        id: sessionsTable.id,
        createdAt: sessionsTable.createdAt,
        expiresAt: sessionsTable.expiresAt,
        revokedAt: sessionsTable.revokedAt,
        replacedBy: sessionsTable.replacedBy,
      })
      .from(sessionsTable)
      .where(eq(sessionsTable.userId, userId))
      .orderBy(desc(sessionsTable.createdAt));

    return rows.map((row) => ({
      ...row,
      isCurrent: currentSessionId !== undefined && row.id === currentSessionId,
    }));
  }

  /**
   * Revoke a single session for the user.
   */
  public async revokeSession(userId: string, sessionId: string) {
    const result = await db
      .update(sessionsTable)
      .set({ revokedAt: new Date() })
      .where(
        and(
          eq(sessionsTable.id, sessionId),
          eq(sessionsTable.userId, userId),
          isNull(sessionsTable.revokedAt),
        ),
      )
      .returning({ id: sessionsTable.id });

    if (!result || result.length === 0) {
      throw new Error("Session not found or already revoked");
    }

    return { revoked: true as const };
  }

  /**
   * Revoke all active sessions for the user, optionally keeping one session.
   */
  public async revokeAllSessions(
    userId: string,
    options?: { exceptSessionId?: string },
  ) {
    const conditions = [
      eq(sessionsTable.userId, userId),
      isNull(sessionsTable.revokedAt),
    ];

    if (options?.exceptSessionId) {
      conditions.push(ne(sessionsTable.id, options.exceptSessionId));
    }

    const result = await db
      .update(sessionsTable)
      .set({ revokedAt: new Date() })
      .where(and(...conditions))
      .returning({ id: sessionsTable.id });

    return { revokedCount: result.length };
  }
}

export default SessionService;
