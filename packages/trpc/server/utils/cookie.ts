import type { CookieOptions, Request, Response } from "express";
import de from "zod/v4/locales/de.cjs";
import { TRPCContext } from "../context";

const ONE_MINUTE = 60;
const ONE_HOUR = 60 * ONE_MINUTE;
const ONE_DAY = 24 * ONE_HOUR;
const ONE_MONTH = 30 * ONE_DAY;
const ONE_YEAR = 365 * ONE_DAY;


const defaultCookieOptions: CookieOptions = {
    path: "/",
    httpOnly: true,
    secure: false,
    sameSite: "strict",
    maxAge: ONE_YEAR
}

export function createCookieFactory(res: Response) {
    return function createCookie(
        name: string,
        value: string,
        opts: CookieOptions = defaultCookieOptions
    ) {
        res.cookie(name, value, opts);
    }
}

export function getCookieFactory(req: Request) {
    return function getCookie(
        name: string,
    ) {
        return req.cookies[name];
    }
}
export function clearCookieFactory(res: Response) {
    return function clearCookie(
        name: string,
        opts: CookieOptions = defaultCookieOptions
    ) {
        res.clearCookie(name, opts);
    }
}


// Authentication related cookies can be created, read and cleared using the above factories in the context.
const AUTH_COOKIE_NAME = "auth_token";
export function setAuthenticationCookie(ctx: TRPCContext, accessToken: string) {
    ctx.createCookie(AUTH_COOKIE_NAME, accessToken);
}
export function getAuthenticationCookie(ctx: TRPCContext, accessToken: string) {
    return ctx.getCookie(AUTH_COOKIE_NAME);
}
export function clearAuthenticationCookie(ctx: TRPCContext, accessToken: string) {
    ctx.clearCookie(AUTH_COOKIE_NAME);
}