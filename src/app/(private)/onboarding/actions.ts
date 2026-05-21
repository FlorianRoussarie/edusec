"use server";

import { GoalStatus, Prisma, RecoveryGoal, UserRole } from "@prisma/client";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getRoleRedirect } from "@/lib/auth/config";
import { getCurrentUser } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import {
  addictionOptions,
  goalOptions,
  onboardingSchema,
  type OnboardingActionState,
} from "@/lib/onboarding/validation";

type GoalTemplateInput = {
  addictionName: string;
  goal: RecoveryGoal;
  startDate: Date;
  userAddictionId: string;
  userId: string;
};

const addictionDetails = Object.fromEntries(
  addictionOptions.map((option) => [option.slug, option]),
);

const unitByAddictionSlug: Record<string, string> = {
  alcool: "verres/jour",
  autre: "unites/jour",
  ecrans: "heures/jour",
  "jeux-argent": "sessions/jour",
  sucre: "portions/jour",
  tabac: "cigarettes/jour",
  vape: "sessions/jour",
};

export async function completeOnboardingAction(
  _previousState: OnboardingActionState,
  formData: FormData,
): Promise<OnboardingActionState> {
  const parsed = onboardingSchema.safeParse({
    addictionSlug: formData.get("addictionSlug"),
    averageConsumptionPerDay: formData.get("averageConsumptionPerDay"),
    customAddictionName: formData.get("customAddictionName") || undefined,
    dependencyLevel: formData.get("dependencyLevel"),
    difficultMoments: formData.getAll("difficultMoments"),
    goal: formData.get("goal"),
    otherDifficultMoment: formData.get("otherDifficultMoment") || undefined,
    pricePerUnit: formData.get("pricePerUnit"),
    startDate: formData.get("startDate"),
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      message: "Verifie les informations de ton parcours.",
      status: "error",
    };
  }

  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  if (user.role !== UserRole.USER) {
    redirect(getRoleRedirect(user.role));
  }

  if (user.onboardingCompletedAt) {
    redirect("/dashboard");
  }

  const addictionName =
    parsed.data.addictionSlug === "autre"
      ? parsed.data.customAddictionName || "Autre"
      : addictionDetails[parsed.data.addictionSlug]?.label || "Autre";

  const addictionDescription =
    parsed.data.addictionSlug === "autre"
      ? "Parcours personnalise cree depuis l'onboarding AddictLess."
      : addictionDetails[parsed.data.addictionSlug]?.description;

  await prisma.$transaction(async (tx) => {
    const addiction = await tx.addiction.upsert({
      create: {
        description: addictionDescription,
        isActive: true,
        name: addictionName,
        slug: parsed.data.addictionSlug,
      },
      update: {
        description: addictionDescription,
        isActive: true,
        name: addictionName,
      },
      where: {
        slug: parsed.data.addictionSlug,
      },
    });

    const userAddiction = await tx.userAddiction.upsert({
      create: {
        addictionId: addiction.id,
        averageConsumptionBeforeQuit: new Prisma.Decimal(
          parsed.data.averageConsumptionPerDay,
        ),
        consumptionUnit: unitByAddictionSlug[parsed.data.addictionSlug],
        dependencyLevel: parsed.data.dependencyLevel,
        difficultMoments: parsed.data.difficultMoments,
        goal: parsed.data.goal as RecoveryGoal,
        pricePerUnit: new Prisma.Decimal(parsed.data.pricePerUnit),
        startDate: parsed.data.startDate,
        userId: user.id,
      },
      update: {
        averageConsumptionBeforeQuit: new Prisma.Decimal(
          parsed.data.averageConsumptionPerDay,
        ),
        consumptionUnit: unitByAddictionSlug[parsed.data.addictionSlug],
        dependencyLevel: parsed.data.dependencyLevel,
        difficultMoments: parsed.data.difficultMoments,
        goal: parsed.data.goal as RecoveryGoal,
        pricePerUnit: new Prisma.Decimal(parsed.data.pricePerUnit),
        startDate: parsed.data.startDate,
      },
      where: {
        userId_addictionId: {
          addictionId: addiction.id,
          userId: user.id,
        },
      },
    });

    await tx.goal.createMany({
      data: buildInitialGoals({
        addictionName,
        goal: parsed.data.goal as RecoveryGoal,
        startDate: parsed.data.startDate,
        userAddictionId: userAddiction.id,
        userId: user.id,
      }),
    });

    await tx.user.update({
      data: {
        onboardingCompletedAt: new Date(),
      },
      where: {
        id: user.id,
      },
    });
  });

  revalidatePath("/dashboard");
  redirect("/dashboard");
}

function buildInitialGoals({
  addictionName,
  goal,
  startDate,
  userAddictionId,
  userId,
}: GoalTemplateInput) {
  const oneWeekFromStart = new Date(startDate);
  oneWeekFromStart.setDate(oneWeekFromStart.getDate() + 7);

  const twoWeeksFromStart = new Date(startDate);
  twoWeeksFromStart.setDate(twoWeeksFromStart.getDate() + 14);

  const goalLabel =
    goalOptions.find((option) => option.value === goal)?.label || "Objectif";

  const progressionGoal =
    goal === RecoveryGoal.REDUCE_PROGRESSIVELY
      ? {
          description:
            "Prendre une premiere marche atteignable avant de reduire davantage.",
          targetUnit: "pourcentage",
          targetValue: 20,
          title: `Reduire ${addictionName.toLowerCase()} de 20%`,
        }
      : goal === RecoveryGoal.TRACK_ONLY
        ? {
            description:
              "Installer l'habitude de noter sans pression pour mieux comprendre les declencheurs.",
            targetUnit: "jours suivis",
            targetValue: 7,
            title: "Completer 7 jours de suivi",
          }
        : {
            description:
              "Transformer le premier cap en victoire visible et motivante.",
            targetUnit: "jours",
            targetValue: 7,
            title: `Atteindre 7 jours sans ${addictionName.toLowerCase()}`,
          };

  return [
    {
      description: `Premier cap lie a l'objectif : ${goalLabel.toLowerCase()}.`,
      status: GoalStatus.ACTIVE,
      targetDate: oneWeekFromStart,
      targetUnit: "jour",
      targetValue: 1,
      title: "Traverser les prochaines 24 heures",
      userAddictionId,
      userId,
    },
    {
      description:
        "Noter les envies fortes pour identifier les moments qui demandent le plus de soutien.",
      status: GoalStatus.ACTIVE,
      targetDate: twoWeeksFromStart,
      targetUnit: "envies notees",
      targetValue: 5,
      title: "Noter 5 envies difficiles",
      userAddictionId,
      userId,
    },
    {
      description: progressionGoal.description,
      status: GoalStatus.ACTIVE,
      targetDate: twoWeeksFromStart,
      targetUnit: progressionGoal.targetUnit,
      targetValue: progressionGoal.targetValue,
      title: progressionGoal.title,
      userAddictionId,
      userId,
    },
  ];
}
