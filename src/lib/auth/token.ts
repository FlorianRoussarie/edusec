import { SignJWT, jwtVerify } from "jose";
import type { AuthRole } from "@/lib/auth/config";
import { SESSION_MAX_AGE_SECONDS } from "@/lib/auth/config";

export type AuthSession = {
  email: string;
  name: string;
  role: AuthRole;
  userId: string;
};

function getAuthSecret() {
  const secret = process.env.AUTH_SECRET;

  if (!secret) {
    throw new Error("AUTH_SECRET is required for authentication.");
  }

  if (process.env.NODE_ENV === "production" && secret.length < 32) {
    throw new Error("AUTH_SECRET must be at least 32 characters in production.");
  }

  return new TextEncoder().encode(secret);
}

export async function signSessionToken(session: AuthSession) {
  return new SignJWT({
    email: session.email,
    name: session.name,
    role: session.role,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(session.userId)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_SECONDS}s`)
    .sign(getAuthSecret());
}

export async function verifySessionToken(token: string): Promise<AuthSession> {
  const { payload } = await jwtVerify(token, getAuthSecret());

  if (
    !payload.sub ||
    typeof payload.email !== "string" ||
    typeof payload.name !== "string" ||
    !isAuthRole(payload.role)
  ) {
    throw new Error("Invalid auth session payload.");
  }

  return {
    email: payload.email,
    name: payload.name,
    role: payload.role,
    userId: payload.sub,
  };
}

function isAuthRole(role: unknown): role is AuthRole {
  return role === "USER" || role === "PROFESSIONAL" || role === "ADMIN";
}
