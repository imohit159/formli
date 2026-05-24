import { zodUndefinedModel } from "../../schema";
import { sessionService } from "../../services";
import {
  listSessionsOutputSchema,
  revokeSessionInputSchema,
  revokeSessionOutputSchema,
  revokeAllSessionsInputSchema,
  revokeAllSessionsOutputSchema,
} from "@repo/services/session/model";
import { protectedProcedure, router } from "../../trpc";
import { generatePath } from "../../utils/path-generator";
import { clearAuthCookies } from "../../utils/cookie";

const TAGS = ["Sessions"];
const getPath = generatePath("/sessions");

export const sessionsRouter = router({
  list: protectedProcedure
    .meta({ openapi: { method: "GET", path: getPath("/"), tags: TAGS } })
    .input(zodUndefinedModel)
    .output(listSessionsOutputSchema)
    .query(async ({ ctx }) => {
      return await sessionService.listSessions(ctx.userId!, ctx.sessionId);
    }),

  revoke: protectedProcedure
    .meta({ openapi: { method: "POST", path: getPath("/revoke"), tags: TAGS } })
    .input(revokeSessionInputSchema)
    .output(revokeSessionOutputSchema)
    .mutation(async ({ ctx, input }) => {
      await sessionService.revokeSession(ctx.userId!, input.sessionId);

      if (input.sessionId === ctx.sessionId) {
        clearAuthCookies(ctx);
      }

      return { revoked: true };
    }),

  revokeAll: protectedProcedure
    .meta({ openapi: { method: "POST", path: getPath("/revoke-all"), tags: TAGS } })
    .input(revokeAllSessionsInputSchema)
    .output(revokeAllSessionsOutputSchema)
    .mutation(async ({ ctx, input }) => {
      const exceptSessionId = input.keepCurrent ? ctx.sessionId : undefined;

      const { revokedCount } = await sessionService.revokeAllSessions(ctx.userId!, {
        exceptSessionId,
      });

      if (!input.keepCurrent) {
        clearAuthCookies(ctx);
      }

      return { revokedCount };
    }),
});
