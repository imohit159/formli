import * as trpcExpress from '@trpc/server/adapters/express';
import { createCookieFactory, getCookieFactory, clearCookieFactory } from './utils/cookie';


export interface TRPCContext {
    createCookie: ReturnType<typeof createCookieFactory>;
    getCookie: ReturnType<typeof getCookieFactory>;
    clearCookie: ReturnType<typeof clearCookieFactory>;
    ip: string;
    userId?: string;
    sessionId?: string;
}

// created for each request
export const createContext = async ({
    req,
    res,
}: trpcExpress.CreateExpressContextOptions): Promise<TRPCContext> => {
    const ctx: TRPCContext = {
        createCookie: createCookieFactory(res),
        getCookie: getCookieFactory(req),
        clearCookie: clearCookieFactory(res),
        ip: req.ip ?? req.socket.remoteAddress ?? "unknown",
    };
    return ctx;
};


export type Context = Awaited<ReturnType<typeof createContext>>;
