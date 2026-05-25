import { router } from "./trpc";

import { healthRouter } from "./routes/health/route";
import { authRouter } from "./routes/auth/route";
import { sessionsRouter } from "./routes/sessions/route";
import { formsRouter } from "./routes/forms/route";

export const serverRouter = router({
  health: healthRouter,
  auth: authRouter,
  sessions: sessionsRouter,
  forms: formsRouter,
});

export { createContext } from "./context";
export type ServerRouter = typeof serverRouter;