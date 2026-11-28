import { NextRequest, NextResponse } from "next/server";
import { COOKIE_KEYS } from "./lib/enums";
import { ROUTES } from "./lib/constants";
import { jwtDecode } from "jwt-decode";
import { AppConfigs } from "./configs/env";

const protectedBaseRoutes = ["/my", "/admin"];

function isJwtExpired(token: string | undefined): boolean {
  try {
    if (!token) return true;
    const { exp } = jwtDecode(token);

    if (!exp) return true;
    return exp <= Math.floor(Date.now() / 1000) + 30;
  } catch {
    return true;
  }
}

async function tryRefresh(
  refreshToken: string,
): Promise<{ accessToken: string; refreshToken: string } | null> {
  try {
    const res = await fetch(`${AppConfigs.API_URL}auth/refresh-token`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
    });
    if (!res.ok) return null;
    const { data } = await res.json();
    return data;
  } catch {
    return null;
  }
}

function getTokenMaxAge(token: string): number {
  try {
    const { exp } = jwtDecode<{ exp?: number }>(token);
    if (!exp) return 15 * 60;
    return Math.max(60, exp - Math.floor(Date.now() / 1000));
  } catch {
    return 15 * 60;
  }
}

async function Proxy(req: NextRequest) {
  const requestHeaders = new Headers(req.headers);
  const pathname = req.nextUrl?.pathname;

  const isPathProtected = protectedBaseRoutes.some((r) =>
    pathname?.startsWith(r),
  );

  if (!isPathProtected) {
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  const accessToken = req.cookies.get(COOKIE_KEYS.AUTH_TOKEN)?.value;
  const refreshToken = req.cookies.get(COOKIE_KEYS.REFRESH_TOKEN)?.value;

  if (!isJwtExpired(accessToken)) {
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  if (!refreshToken) {
    const url = req.nextUrl.clone();
    url.pathname = ROUTES.auth.login;
    url.searchParams.set("redirect", pathname);
    return NextResponse.redirect(url);
  }

  const newTokens = await tryRefresh(refreshToken);

  if (!newTokens) {
    const url = req.nextUrl.clone();
    url.pathname = ROUTES.auth.login;
    url.searchParams.set("redirect", pathname);
    return NextResponse.redirect(url);
  }

  requestHeaders.set("x-refreshed-access-token", newTokens.accessToken);
  requestHeaders.set("x-refreshed-refresh-token", newTokens.refreshToken);

  const response = NextResponse.next({ request: { headers: requestHeaders } });

  response.cookies.set(COOKIE_KEYS.AUTH_TOKEN, newTokens.accessToken, {
    path: "/",
    httpOnly: false,
    sameSite: "lax",
    maxAge: getTokenMaxAge(newTokens.accessToken),
  });
  response.cookies.set(COOKIE_KEYS.REFRESH_TOKEN, newTokens.refreshToken, {
    path: "/",
    httpOnly: false,
    sameSite: "lax",
    maxAge: 30 * 24 * 60 * 60,
  });
  return response;
}

export default Proxy;
