import { NextRequest, NextResponse } from "next/server";

// Auth pages — public for guests, redirect to dashboard when logged in
const GUEST_ONLY_PATHS = [
  "/login",
  "/signup",
  "/verify-email",
  "/forgot-password",
  "/reset-password",
  "/resend-verification",
];

function matchesPath(pathname: string, paths: string[]): boolean {
  return paths.some(
    (p) => pathname === p || pathname.startsWith(p + "/"),
  );
}

function isGuestOnlyPath(pathname: string): boolean {
  return matchesPath(pathname, GUEST_ONLY_PATHS);
}

function isPublicPath(pathname: string): boolean {
  return pathname === "/" || isGuestOnlyPath(pathname);
}

function hasAuthCookies(request: NextRequest): boolean {
  return (
    !!request.cookies.get("access_token")?.value ||
    !!request.cookies.get("refresh_token")?.value
  );
}

async function refreshServerSide(request: NextRequest): Promise<Response | null> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) return null;

  // Forward the Cookie header manually — fetch() on the server doesn't
  // send cookies automatically the way a browser does
  const cookieHeader = request.headers.get("cookie") ?? "";

  try {
    const apiOrigin = apiUrl.replace(/\/trpc\/?$/, "");
    const response = await fetch(`${apiOrigin}/auth/refresh`, {
      method: "POST",
      headers: { Cookie: cookieHeader },
    });
    return response.ok ? response : null;
  } catch {
    return null;
  }
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isPublicPath(pathname)) {
    if (isGuestOnlyPath(pathname) && hasAuthCookies(request)) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    return NextResponse.next();
  }

  const accessToken = request.cookies.get("access_token")?.value;

  // Happy path — access token present, let tRPC verify it server-side
  // (a tampered token will get a 401 from tRPC, caught by authRetryLink)
  if (accessToken) {
    return NextResponse.next();
  }

  // No access token — try a silent server-side refresh
  const refreshToken = request.cookies.get("refresh_token")?.value;

  if (!refreshToken) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  const refreshResponse = await refreshServerSide(request);

  if (!refreshResponse) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Refresh succeeded — forward the new Set-Cookie headers so the browser
  // and the subsequent RSC request both see the fresh tokens
  const nextResponse = NextResponse.next();
  refreshResponse.headers.forEach((value, key) => {
    if (key.toLowerCase() === "set-cookie") {
      nextResponse.headers.append("Set-Cookie", value);
    }
  });

  return nextResponse;
}

export const config = {
  matcher: [
    // Run on all routes except Next.js internals and static assets
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
