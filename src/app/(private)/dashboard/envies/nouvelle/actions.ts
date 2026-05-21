"use server";

import { CravingResult, UserAddictionStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth/session";
import {
  cravingSchema,
  type CravingActionState,
} from "@/lib/cravings/validation";

export async function declareCravingAction(
  _previousState: CravingActionState,
  formData: FormData,
): Promise<CravingActionState> {
  const parsed = cravingSchema.safeParse({
    emotion: formData.get("emotion"),
    intensity: formData.get("intensity"),
    location: formData.get("location"),
    note: formData.get("note") || undefined,
    postToCommunity: formData.get("postToCommunity") === "on",
    redirectTo: formData.get("redirectTo") || "dashboard",
    result: formData.get("result"),
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      message: "Verifie les informations de l'envie.",
      status: "error",
    };
  }

  const user = await requireAuth(["USER"]);

  if (!user.onboardingCompletedAt) {
    redirect("/onboarding");
  }

  const userAddiction = await prisma.userAddiction.findFirst({
    include: {
      addiction: true,
    },
    orderBy: {
      createdAt: "asc",
    },
    where: {
      status: UserAddictionStatus.ACTIVE,
      userId: user.id,
    },
  });

  if (!userAddiction) {
    return {
      message:
        "Configure d'abord un parcours actif avant de declarer une envie.",
      status: "error",
    };
  }

  const cravingResult = mapFormResultToCravingResult(parsed.data.result);
  const now = new Date();

  await prisma.$transaction(async (tx) => {
    await tx.craving.create({
      data: {
        emotion: parsed.data.emotion,
        intensity: parsed.data.intensity,
        location: parsed.data.location,
        note: parsed.data.note,
        occurredAt: now,
        result: cravingResult,
        userAddictionId: userAddiction.id,
        userId: user.id,
      },
    });

    if (parsed.data.result === "CONSUMED") {
      const currentStreak = getDaysWithoutConsumption(
        userAddiction.startDate,
        userAddiction.currentStreak,
      );

      await tx.userAddiction.update({
        data: {
          bestStreak: Math.max(userAddiction.bestStreak, currentStreak),
          currentStreak: 0,
          startDate: startOfToday(now),
        },
        where: {
          id: userAddiction.id,
        },
      });
    }

    if (parsed.data.result === "RESISTED") {
      const currentStreak = getDaysWithoutConsumption(
        userAddiction.startDate,
        userAddiction.currentStreak,
      );

      await tx.userAddiction.update({
        data: {
          bestStreak: Math.max(userAddiction.bestStreak, currentStreak),
          currentStreak,
        },
        where: {
          id: userAddiction.id,
        },
      });
    }

    if (parsed.data.result === "ASK_HELP" && parsed.data.postToCommunity) {
      await tx.post.create({
        data: {
          authorId: user.id,
          content: buildSupportPostContent({
            emotion: parsed.data.emotion,
            intensity: parsed.data.intensity,
            location: parsed.data.location,
            note: parsed.data.note,
          }),
          title: `Besoin d'aide maintenant - ${userAddiction.addiction.name}`,
        },
      });
    }
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/envies/nouvelle");

  if (parsed.data.redirectTo === "dashboard") {
    redirect(`/dashboard?craving=${parsed.data.result.toLowerCase()}`);
  }

  return {
    message: buildSuccessMessage(parsed.data.result),
    status: "success",
  };
}

function mapFormResultToCravingResult(result: "ASK_HELP" | "CONSUMED" | "RESISTED") {
  if (result === "CONSUMED") {
    return CravingResult.CONSUMED;
  }

  if (result === "RESISTED") {
    return CravingResult.RESISTED;
  }

  return CravingResult.PENDING;
}

function buildSuccessMessage(result: "ASK_HELP" | "CONSUMED" | "RESISTED") {
  if (result === "RESISTED") {
    return "Envie enregistree. Tu viens de transformer un moment difficile en victoire concrete.";
  }

  if (result === "CONSUMED") {
    return "Rechute enregistree sans jugement. Le suivi est la pour comprendre et repartir proprement.";
  }

  return "Demande d'aide enregistree. Respire, reste ici quelques instants, tu n'es pas seul.";
}

function buildSupportPostContent({
  emotion,
  intensity,
  location,
  note,
}: {
  emotion: string;
  intensity: number;
  location: string;
  note?: string;
}) {
  return [
    `Je traverse une envie intense (${intensity}/10).`,
    `Emotion ressentie : ${emotion}.`,
    `Lieu : ${location}.`,
    note ? `Note : ${note}` : null,
    "J'aimerais recevoir un peu de soutien maintenant.",
  ]
    .filter(Boolean)
    .join("\n\n");
}

function getDaysWithoutConsumption(startDate: Date, currentStreak: number) {
  const day = 24 * 60 * 60 * 1000;
  const today = startOfToday(new Date());
  const start = startOfToday(startDate);
  const daysFromStart = Math.max(
    0,
    Math.floor((today.getTime() - start.getTime()) / day),
  );

  return Math.max(currentStreak, daysFromStart);
}

function startOfToday(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}
