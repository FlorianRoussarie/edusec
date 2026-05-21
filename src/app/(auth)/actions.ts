"use server";

import { Prisma, UserRole } from "@prisma/client";
import { redirect } from "next/navigation";
import type { AuthActionState } from "@/lib/auth/action-state";
import { clearAuthSession, createAuthSession } from "@/lib/auth/session";
import {
  getRoleRedirect,
  isSafeNextPath,
} from "@/lib/auth/config";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import {
  createPasswordResetToken,
  hashPasswordResetToken,
} from "@/lib/auth/reset-token";
import {
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
} from "@/lib/auth/validation";
import { prisma } from "@/lib/prisma";

export async function registerAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = registerSchema.safeParse({
    email: formData.get("email"),
    name: formData.get("name"),
    password: formData.get("password"),
    role: formData.get("role") || "USER",
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      message: "Verifie les champs du formulaire.",
      status: "error",
    };
  }

  const passwordHash = await hashPassword(parsed.data.password);
  const role =
    parsed.data.role === "PROFESSIONAL"
      ? UserRole.PROFESSIONAL
      : UserRole.USER;

  let user;

  try {
    user = await prisma.user.create({
      data: {
        email: parsed.data.email,
        name: parsed.data.name,
        passwordHash,
        professionalProfile:
          role === UserRole.PROFESSIONAL
            ? {
                create: {
                  displayName: parsed.data.name,
                  specialty: "A renseigner",
                  verificationStatus: "PENDING",
                },
              }
            : undefined,
        role,
      },
      select: {
        email: true,
        id: true,
        name: true,
        onboardingCompletedAt: true,
        role: true,
      },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return {
        fieldErrors: {
          email: ["Un compte existe deja avec cet email."],
        },
        message: "Impossible de creer le compte.",
        status: "error",
      };
    }

    return {
      message: "Une erreur est survenue pendant l'inscription.",
      status: "error",
    };
  }

  await createAuthSession(user);
  redirect(getPostAuthRedirect(user));
}

export async function loginAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    next: formData.get("next"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      message: "Verifie les champs du formulaire.",
      status: "error",
    };
  }

  const email = parsed.data.email.toLowerCase();
  const user = await prisma.user.findUnique({
    select: {
      email: true,
      id: true,
      name: true,
      onboardingCompletedAt: true,
      passwordHash: true,
      role: true,
    },
    where: {
      email,
    },
  });

  if (!user?.passwordHash) {
    return {
      message: "Identifiants invalides.",
      status: "error",
    };
  }

  const isPasswordValid = await verifyPassword(
    parsed.data.password,
    user.passwordHash,
  );

  if (!isPasswordValid) {
    return {
      message: "Identifiants invalides.",
      status: "error",
    };
  }

  await prisma.user.update({
    data: {
      lastLoginAt: new Date(),
    },
    where: {
      id: user.id,
    },
  });

  await createAuthSession(user);

  redirect(getPostAuthRedirect(user, parsed.data.next));
}

export async function forgotPasswordAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = forgotPasswordSchema.safeParse({
    email: formData.get("email"),
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      message: "Verifie l'adresse email.",
      status: "error",
    };
  }

  const user = await prisma.user.findUnique({
    select: {
      email: true,
      id: true,
    },
    where: {
      email: parsed.data.email,
    },
  });

  if (user) {
    const token = createPasswordResetToken();
    const tokenHash = hashPasswordResetToken(token);
    const expiresAt = new Date(Date.now() + 1000 * 60 * 30);

    await prisma.passwordResetToken.create({
      data: {
        expiresAt,
        tokenHash,
        userId: user.id,
      },
    });

    if (process.env.NODE_ENV !== "production") {
      const appUrl = process.env.APP_URL || "http://localhost:3000";
      console.info(
        `Password reset token for ${user.email}: ${appUrl}/forgot-password?token=${token}`,
      );
    }
  }

  return {
    message:
      "Si un compte existe avec cet email, un lien de reinitialisation sera envoye.",
    status: "success",
  };
}

export async function resetPasswordAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = resetPasswordSchema.safeParse({
    password: formData.get("password"),
    token: formData.get("token"),
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      message: "Verifie le nouveau mot de passe.",
      status: "error",
    };
  }

  const tokenHash = hashPasswordResetToken(parsed.data.token);
  const resetToken = await prisma.passwordResetToken.findUnique({
    include: {
      user: {
        select: {
          email: true,
          id: true,
          name: true,
          onboardingCompletedAt: true,
          role: true,
        },
      },
    },
    where: {
      tokenHash,
    },
  });

  if (
    !resetToken ||
    resetToken.usedAt ||
    resetToken.expiresAt.getTime() < Date.now()
  ) {
    return {
      message: "Ce lien est invalide ou expire.",
      status: "error",
    };
  }

  const passwordHash = await hashPassword(parsed.data.password);

  const user = await prisma.$transaction(async (tx) => {
    const updatedUser = await tx.user.update({
      data: {
        passwordHash,
      },
      select: {
        email: true,
        id: true,
        name: true,
        onboardingCompletedAt: true,
        role: true,
      },
      where: {
        id: resetToken.userId,
      },
    });

    await tx.passwordResetToken.update({
      data: {
        usedAt: new Date(),
      },
      where: {
        id: resetToken.id,
      },
    });

    await tx.passwordResetToken.deleteMany({
      where: {
        id: {
          not: resetToken.id,
        },
        usedAt: null,
        userId: resetToken.userId,
      },
    });

    return updatedUser;
  });

  await createAuthSession(user);
  redirect(getPostAuthRedirect(user));
}

export async function logoutAction() {
  await clearAuthSession();
  redirect("/login");
}

type PostAuthRedirectUser = {
  onboardingCompletedAt: Date | null;
  role: UserRole;
};

function getPostAuthRedirect(
  user: PostAuthRedirectUser,
  nextPath?: string | null,
) {
  if (user.role === UserRole.USER && !user.onboardingCompletedAt) {
    return "/onboarding";
  }

  if (isSafeNextPath(nextPath)) {
    return nextPath;
  }

  return getRoleRedirect(user.role);
}
