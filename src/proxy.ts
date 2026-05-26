import { NextRequest, NextResponse } from "next/server";
import { COOKIE_KEYS } from "./lib/enums";
import { ROUTES } from "./lib/constants";

function Proxy(req: NextRequest) {
  const pathname = req.nextUrl?.pathname;
  const protectedBaseRoutes = ["/my"];
  const isPathProtected = protectedBaseRoutes?.some((r) =>
    pathname?.startsWith(r),
  );

  const token = req.cookies.get(COOKIE_KEYS.Auth_TOKEN);

  if (isPathProtected && !token) {
    const url = req.nextUrl.clone();
    url.pathname = ROUTES.auth.login;
    url.searchParams.set("redirect", pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export default Proxy;
