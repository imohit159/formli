import { z } from "zod";

export const sessionListItemSchema = z.object({
  id: z.uuid(),
  createdAt: z.date(),
  expiresAt: z.date(),
  revokedAt: z.date().nullable(),
  replacedBy: z.uuid().nullable(),
  isCurrent: z.boolean(),
});

export type SessionListItemType = z.infer<typeof sessionListItemSchema>;

export const listSessionsOutputSchema = z.array(sessionListItemSchema);
export type ListSessionsOutputType = z.infer<typeof listSessionsOutputSchema>;

export const revokeSessionInputSchema = z.object({
  sessionId: z.uuid().describe("ID of the session to revoke"),
});
export type RevokeSessionInputType = z.infer<typeof revokeSessionInputSchema>;

export const revokeSessionOutputSchema = z.object({
  revoked: z.literal(true),
});
export type RevokeSessionOutputType = z.infer<typeof revokeSessionOutputSchema>;

export const revokeAllSessionsInputSchema = z.object({
  keepCurrent: z.boolean().default(true).describe("Keep the current session active"),
});
export type RevokeAllSessionsInputType = z.infer<typeof revokeAllSessionsInputSchema>;

export const revokeAllSessionsOutputSchema = z.object({
  revokedCount: z.number(),
});
export type RevokeAllSessionsOutputType = z.infer<typeof revokeAllSessionsOutputSchema>;

export type AccessTokenPayload = {
  id: string;
  sessionId: string;
};
