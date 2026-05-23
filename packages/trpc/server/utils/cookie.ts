import type { CookieOptions, Request, Response } from "express";
import { TRPCContext } from "../context";

const ONE_MINUTE = 60;
const ONE_HOUR = 60 * ONE_MINUTE;
const ONE_DAY = 24 * ONE_HOUR;
const ONE_WEEK = 7 * ONE_DAY;


const ACCESS_TOKEN_COOKIE = "access_token";
const REFRESH_TOKEN_COOKIE = "refresh_token";


const defaultCookieOptions: CookieOptions = {
    path: "/",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
};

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


// Auth cookie helpers
export function setAccessTokenCookie(ctx: TRPCContext, accessToken: string) {
    ctx.createCookie(ACCESS_TOKEN_COOKIE, accessToken, {
        ...defaultCookieOptions,
        maxAge: 15 * ONE_MINUTE * 1000 // in miliseconds
    });
}

export function setRefreshTokenCookie(ctx: TRPCContext, refreshToken: string) {
    ctx.createCookie(REFRESH_TOKEN_COOKIE, refreshToken, {
        ...defaultCookieOptions,
        maxAge: ONE_WEEK * 1000 // in milliseconds
    });
}

export function setAuthCookies(ctx: TRPCContext, accessToken: string, refreshToken: string) {
    setAccessTokenCookie(ctx, accessToken);
    setRefreshTokenCookie(ctx, refreshToken);
}

export function getAccessTokenCookie(ctx: TRPCContext) {
    return ctx.getCookie(ACCESS_TOKEN_COOKIE);
}

export function getRefreshTokenCookie(ctx: TRPCContext) {
    return ctx.getCookie(REFRESH_TOKEN_COOKIE);
}

export function clearAuthCookies(ctx: TRPCContext) {
    ctx.clearCookie(ACCESS_TOKEN_COOKIE);
    ctx.clearCookie(REFRESH_TOKEN_COOKIE);
}