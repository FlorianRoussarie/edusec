import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  AUTH_COOKIE_NAME,
  canAccessPath,
  getRoleRedirect,
  isAuthRoute,
  isProtectedPath,
} from "@/lib/auth/config";
import { verifySessionToken } from "@/lib/auth/token";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;
  const session = token ? await getSessionFromToken(token) : null;

  if (isProtectedPath(pathname) && !session) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", pathname);

    return NextResponse.redirect(loginUrl);
  }

  if (session && isAuthRoute(pathname)) {
    return NextResponse.redirect(
      new URL(getRoleRedirect(session.role), request.url),
    );
  }

  if (
    session &&
    isProtectedPath(pathname) &&
    !canAccessPath(session.role, pathname)
  ) {
    return NextResponse.redirect(
      new URL(getRoleRedirect(session.role), request.url),
    );
  }

  return NextResponse.next();
}

async function getSessionFromToken(token: string) {
  try {
    return await verifySessionToken(token);
  } catch {
    return null;
  }
}

export const config = {
  matcher: [
    "/login",
    "/register",
    "/forgot-password",
    "/dashboard/:path*",
    "/onboarding/:path*",
    "/admin/:path*",
    "/pro/:path*",
  ],
};
