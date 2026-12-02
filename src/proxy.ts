import { NextRequest, NextResponse } from "next/server";
import { jwtDecode } from "jwt-decode";

import { COOKIE_KEYS, USER_ROLES } from "./lib/enums";
import { ROUTES } from "./lib/constants";
import { AppConfigs } from "./configs/env";

interface ProtectedRoute {
  path: string;
  allowedRoles: USER_ROLES[];
}

interface JwtPayload {
  exp?: number;
  role?: USER_ROLES;
}

interface RefreshResult {
  accessToken: string;
  setCookies: string[];
}

const protectedRoutes: ProtectedRoute[] = [
  {
    path: "/my",
    allowedRoles: [USER_ROLES.USER, USER_ROLES.ADMIN],
  },
  {
    path: "/admin",
    allowedRoles: [USER_ROLES.ADMIN],
  },
];

function isProtectedRoute(pathname: string): boolean {
  return protectedRoutes.some(
    ({ path }) => pathname === path || pathname.startsWith(`${path}/`),
  );
}

function isRoleAllowedOnRoute(
  pathname: string,
  role: USER_ROLES = USER_ROLES.GUEST,
): boolean {
  const route = protectedRoutes.find(
    ({ path }) => pathname === path || pathname.startsWith(`${path}/`),
  );

  return !!route?.allowedRoles.includes(role);
}

function isJwtExpired(token?: string): boolean {
  try {
    if (!token) return true;

    const { exp } = jwtDecode<JwtPayload>(token);

    if (!exp) return true;

    return exp <= Math.floor(Date.now() / 1000) + 30;
  } catch {
    return true;
  }
}

function getUserRoleFromJWT(token?: string): USER_ROLES {
  try {
    if (!token) return USER_ROLES.GUEST;

    const { role } = jwtDecode<JwtPayload>(token);

    return Object.values(USER_ROLES).includes(role as USER_ROLES)
      ? (role as USER_ROLES)
      : USER_ROLES.GUEST;
  } catch {
    return USER_ROLES.GUEST;
  }
}

function getCookieValue(setCookie: string, cookieName: string): string | null {
  const prefix = `${cookieName}=`;

  if (!setCookie.startsWith(prefix)) return null;

  return setCookie.slice(prefix.length).split(";")[0];
}

async function tryRefresh(refreshToken: string): Promise<RefreshResult | null> {
  try {
    const apiUrl = `${AppConfigs.API_URL.replace(/\/+$/, "")}/auth/refresh-token`;

    const res = await fetch(apiUrl, {
      method: "POST",
      headers: {
        Cookie: `${COOKIE_KEYS.REFRESH_TOKEN}=${refreshToken}`,
      },
      cache: "no-store",
    });

    if (!res.ok) return null;

    const setCookies = res.headers.getSetCookie();

    const accessCookie = setCookies.find((cookie) =>
      cookie.startsWith(`${COOKIE_KEYS.ACCESS_TOKEN}=`),
    );

    const refreshCookie = setCookies.find((cookie) =>
      cookie.startsWith(`${COOKIE_KEYS.REFRESH_TOKEN}=`),
    );

    if (!accessCookie || !refreshCookie) return null;

    const accessToken = getCookieValue(accessCookie, COOKIE_KEYS.ACCESS_TOKEN);

    if (!accessToken || isJwtExpired(accessToken)) return null;

    return { accessToken, setCookies };
  } catch {
    return null;
  }
}

function redirectToLogin(req: NextRequest) {
  const url = req.nextUrl.clone();

  url.pathname = ROUTES.auth.login;
  url.search = "";
  url.searchParams.set(
    "redirect",
    `${req.nextUrl.pathname}${req.nextUrl.search}`,
  );

  const response = NextResponse.redirect(url);

  response.cookies.delete(COOKIE_KEYS.ACCESS_TOKEN);
  response.cookies.delete(COOKIE_KEYS.REFRESH_TOKEN);

  return response;
}

function redirectByRole(req: NextRequest, role: USER_ROLES): NextResponse {
  if (role === USER_ROLES.USER) {
    return NextResponse.redirect(new URL("/my", req.url));
  }

  if (role === USER_ROLES.ADMIN) {
    return NextResponse.redirect(new URL("/admin", req.url));
  }

  return redirectToLogin(req);
}

async function Proxy(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  if (!isProtectedRoute(pathname)) {
    return NextResponse.next();
  }

  const accessToken = req.cookies.get(COOKIE_KEYS.ACCESS_TOKEN)?.value;
  const refreshToken = req.cookies.get(COOKIE_KEYS.REFRESH_TOKEN)?.value;

  // 1. Valid access token: verify role before allowing access.
  if (!isJwtExpired(accessToken)) {
    const role = getUserRoleFromJWT(accessToken);

    if (isRoleAllowedOnRoute(pathname, role)) {
      return NextResponse.next();
    }

    return redirectByRole(req, role);
  }

  // 2. Expired/missing access token: attempt refresh.
  if (!refreshToken) {
    return redirectToLogin(req);
  }

  const refreshResult = await tryRefresh(refreshToken);

  if (!refreshResult) {
    return redirectToLogin(req);
  }

  // 3. Check role from the newly issued access token.
  const role = getUserRoleFromJWT(refreshResult.accessToken);

  const response = isRoleAllowedOnRoute(pathname, role)
    ? NextResponse.redirect(req.nextUrl)
    : redirectByRole(req, role);

  // 4. Forward rotated cookies to the browser.
  for (const cookie of refreshResult.setCookies) {
    response.headers.append("Set-Cookie", cookie);
  }

  return response;
}

export default Proxy;
