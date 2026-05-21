import "server-only";
import { UserRole } from "@prisma/client";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  AUTH_COOKIE_NAME,
  SESSION_MAX_AGE_SECONDS,
  getRoleRedirect,
} from "@/lib/auth/config";
import type { AuthRole } from "@/lib/auth/config";
import { prisma } from "@/lib/prisma";
import { signSessionToken, verifySessionToken } from "@/lib/auth/token";

type SessionUser = {
  email: string;
  id: string;
  name: string;
  role: UserRole;
};

export async function createAuthSession(user: SessionUser) {
  const token = await signSessionToken({
    email: user.email,
    name: user.name,
    role: user.role,
    userId: user.id,
  });

  const cookieStore = await cookies();

  cookieStore.set(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    maxAge: SESSION_MAX_AGE_SECONDS,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
}

export async function clearAuthSession() {
  const cookieStore = await cookies();
  cookieStore.delete(AUTH_COOKIE_NAME);
}

export async function getAuthSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  try {
    return await verifySessionToken(token);
  } catch {
    return null;
  }
}

export async function getCurrentUser() {
  const session = await getAuthSession();

  if (!session) {
    return null;
  }

  return prisma.user.findUnique({
    select: {
      email: true,
      id: true,
      name: true,
      onboardingCompletedAt: true,
      role: true,
    },
    where: {
      id: session.userId,
    },
  });
}

export async function requireAuth(allowedRoles?: AuthRole[]) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    redirect(getRoleRedirect(user.role));
  }

  return user;
}
