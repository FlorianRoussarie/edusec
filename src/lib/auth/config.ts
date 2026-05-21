export type AuthRole = "USER" | "PROFESSIONAL" | "ADMIN";

export const AUTH_COOKIE_NAME =
  process.env.AUTH_COOKIE_NAME || "addictless_session";

export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

export const AUTH_ROUTES = ["/login", "/register", "/forgot-password"];

export function getRoleRedirect(role: AuthRole) {
  if (role === "ADMIN") {
    return "/admin/dashboard";
  }

  if (role === "PROFESSIONAL") {
    return "/pro/dashboard";
  }

  return "/dashboard";
}

export function isSafeNextPath(path: string | null | undefined): path is string {
  return Boolean(path && path.startsWith("/") && !path.startsWith("//"));
}

export function isAuthRoute(pathname: string) {
  return AUTH_ROUTES.some((route) => pathname === route);
}

export function isProtectedPath(pathname: string) {
  return (
    pathname === "/dashboard" ||
    pathname.startsWith("/dashboard/") ||
    pathname === "/onboarding" ||
    pathname.startsWith("/onboarding/") ||
    pathname === "/admin/dashboard" ||
    pathname.startsWith("/admin/") ||
    pathname === "/pro/dashboard" ||
    pathname.startsWith("/pro/")
  );
}

export function canAccessPath(role: AuthRole, pathname: string) {
  if (pathname === "/admin/dashboard" || pathname.startsWith("/admin/")) {
    return role === "ADMIN";
  }

  if (pathname === "/pro/dashboard" || pathname.startsWith("/pro/")) {
    return role === "PROFESSIONAL";
  }

  if (pathname === "/dashboard" || pathname.startsWith("/dashboard/")) {
    return role === "USER";
  }

  if (pathname === "/onboarding" || pathname.startsWith("/onboarding/")) {
    return role === "USER";
  }

  return true;
}
