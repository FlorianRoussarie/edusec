import { CravingResult, UserAddictionStatus } from "@prisma/client";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { DashboardSection } from "@/components/dashboard/dashboard-section";
import { DashboardStatCard } from "@/components/dashboard/dashboard-stat-card";
import {
  StatsCharts,
  type DailyCravingPoint,
  type DistributionPoint,
  type ProgressPoint,
} from "@/components/dashboard/stats-charts";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Statistiques",
};

const currencyFormatter = new Intl.NumberFormat("fr-FR", {
  currency: "EUR",
  maximumFractionDigits: 0,
  style: "currency",
});

const numberFormatter = new Intl.NumberFormat("fr-FR", {
  maximumFractionDigits: 0,
});

const percentFormatter = new Intl.NumberFormat("fr-FR", {
  maximumFractionDigits: 0,
  style: "percent",
});

type CravingForStats = {
  emotion: string;
  occurredAt: Date;
  result: CravingResult;
};

type WeeklyEvolutionPoint = {
  consumed: number;
  help: number;
  label: string;
  resisted: number;
  successRate: number;
  total: number;
};

export default async function DashboardStatsPage() {
  const user = await requireAuth(["USER"]);

  if (!user.onboardingCompletedAt) {
    redirect("/onboarding");
  }

  const [activeUserAddiction, fallbackUserAddiction, cravings] =
    await Promise.all([
      prisma.userAddiction.findFirst({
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
      }),
      prisma.userAddiction.findFirst({
        include: {
          addiction: true,
        },
        orderBy: {
          createdAt: "desc",
        },
        where: {
          userId: user.id,
        },
      }),
      prisma.craving.findMany({
        orderBy: {
          occurredAt: "asc",
        },
        select: {
          emotion: true,
          occurredAt: true,
          result: true,
        },
        where: {
          userId: user.id,
        },
      }),
    ]);

  const primaryUserAddiction = activeUserAddiction ?? fallbackUserAddiction;
  const daysWithoutConsumption = primaryUserAddiction
    ? getDaysWithoutConsumption(
        primaryUserAddiction.startDate,
        primaryUserAddiction.currentStreak,
      )
    : 0;
  const averageConsumption = decimalToNumber(
    primaryUserAddiction?.averageConsumptionBeforeQuit,
  );
  const pricePerUnit = decimalToNumber(primaryUserAddiction?.pricePerUnit);
  const avoidedConsumptions = Math.round(daysWithoutConsumption * averageConsumption);
  const moneySaved = avoidedConsumptions * pricePerUnit;

  const totalCravings = cravings.length;
  const resistedCravings = cravings.filter(isResistedCraving).length;
  const relapses = cravings.filter(
    (craving) => craving.result === CravingResult.CONSUMED,
  ).length;
  const helpRequests = cravings.filter(
    (craving) => craving.result === CravingResult.PENDING,
  ).length;
  const successRate = calculateSuccessRate(resistedCravings, relapses);
  const currentStreak = daysWithoutConsumption;
  const bestStreak = Math.max(
    primaryUserAddiction?.bestStreak ?? 0,
    currentStreak,
  );

  const progressData = buildProgressData({
    averageConsumption,
    pricePerUnit,
    startDate: primaryUserAddiction?.startDate,
  });
  const dailyCravings = buildDailyCravings(cravings);
  const emotionDistribution = buildEmotionDistribution(cravings);
  const resultDistribution = buildResultDistribution({
    helpRequests,
    relapses,
    resistedCravings,
  });
  const weeklyEvolution = buildWeeklyEvolution(cravings);

  return (
    <main className="flex-1 px-6 py-10 md:px-8">
      <section className="mx-auto max-w-7xl space-y-8">
        <div className="rounded-lg border border-border bg-white/88 p-6 shadow-panel md:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-4">
              <Badge>Statistiques detaillees</Badge>
              <h1 className="text-4xl font-semibold leading-tight text-ink-950 sm:text-5xl">
                Observe ta progression avec des donnees utiles.
              </h1>
              <p className="text-base leading-8 text-ink-700 sm:text-lg">
                Les chiffres sont calcules depuis ton parcours et tes envies
                enregistrees. Ils servent a comprendre, pas a te juger.
              </p>
            </div>
            <Link
              className={buttonStyles({ variant: "secondary" })}
              href="/dashboard"
            >
              Retour dashboard
            </Link>
          </div>
        </div>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          <DashboardStatCard
            description={primaryUserAddiction?.addiction.name || "Aucun parcours actif"}
            label="Jours sans consommation"
            tone="dark"
            value={numberFormatter.format(daysWithoutConsumption)}
          />
          <DashboardStatCard
            label="Argent economise"
            value={currencyFormatter.format(moneySaved)}
          />
          <DashboardStatCard
            label="Consommations evitees"
            value={numberFormatter.format(avoidedConsumptions)}
          />
          <DashboardStatCard
            label="Total envies"
            value={numberFormatter.format(totalCravings)}
          />
          <DashboardStatCard
            label="Taux de reussite"
            value={percentFormatter.format(successRate)}
          />
          <DashboardStatCard
            label="Envies resistees"
            value={numberFormatter.format(resistedCravings)}
          />
          <DashboardStatCard
            label="Rechutes"
            value={numberFormatter.format(relapses)}
          />
          <DashboardStatCard
            label="Aides demandees"
            value={numberFormatter.format(helpRequests)}
          />
          <DashboardStatCard
            label="Serie actuelle"
            value={`${numberFormatter.format(currentStreak)} jours`}
          />
          <DashboardStatCard
            label="Meilleure serie"
            value={`${numberFormatter.format(bestStreak)} jours`}
          />
        </section>

        <StatsCharts
          dailyCravings={dailyCravings}
          emotionDistribution={emotionDistribution}
          progress={progressData}
          resultDistribution={resultDistribution}
        />

        <DashboardSection
          description="Une lecture semaine par semaine pour repérer les périodes plus sensibles."
          isEmpty={weeklyEvolution.every((week) => week.total === 0)}
          title="Evolution par semaine"
          empty={
            <div className="rounded-lg border border-dashed border-border bg-mist/60 p-5 text-sm leading-6 text-ink-600">
              Aucune envie n&apos;a encore ete enregistree. Les tendances
              hebdomadaires apparaitront des que tu commenceras a declarer tes
              envies.
            </div>
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-separate border-spacing-y-2 text-left text-sm">
              <thead>
                <tr className="text-ink-600">
                  <th className="px-3 py-2 font-medium">Semaine</th>
                  <th className="px-3 py-2 font-medium">Envies</th>
                  <th className="px-3 py-2 font-medium">Resistees</th>
                  <th className="px-3 py-2 font-medium">Rechutes</th>
                  <th className="px-3 py-2 font-medium">Aide</th>
                  <th className="px-3 py-2 font-medium">Taux</th>
                </tr>
              </thead>
              <tbody>
                {weeklyEvolution.map((week) => (
                  <tr className="bg-white/80" key={week.label}>
                    <td className="rounded-l-lg px-3 py-3 font-medium text-ink-950">
                      {week.label}
                    </td>
                    <td className="px-3 py-3 text-ink-700">{week.total}</td>
                    <td className="px-3 py-3 text-ink-700">{week.resisted}</td>
                    <td className="px-3 py-3 text-ink-700">{week.consumed}</td>
                    <td className="px-3 py-3 text-ink-700">{week.help}</td>
                    <td className="rounded-r-lg px-3 py-3 text-ink-700">
                      {percentFormatter.format(week.successRate)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DashboardSection>
      </section>
    </main>
  );
}

function decimalToNumber(value: { toString(): string } | null | undefined) {
  if (!value) {
    return 0;
  }

  return Number(value.toString());
}

function getDaysWithoutConsumption(startDate: Date, currentStreak: number) {
  const day = 24 * 60 * 60 * 1000;
  const today = startOfDay(new Date());
  const start = startOfDay(startDate);
  const daysFromStart = Math.max(
    0,
    Math.floor((today.getTime() - start.getTime()) / day),
  );

  return Math.max(currentStreak, daysFromStart);
}

function buildProgressData({
  averageConsumption,
  pricePerUnit,
  startDate,
}: {
  averageConsumption: number;
  pricePerUnit: number;
  startDate?: Date;
}): ProgressPoint[] {
  if (!startDate) {
    return [];
  }

  const today = startOfDay(new Date());
  const firstVisibleDay = maxDate(startOfDay(startDate), addDays(today, -29));
  const days = getInclusiveDays(firstVisibleDay, today);

  return days.map((date) => {
    const jours = Math.max(0, daysBetween(startOfDay(startDate), date));
    const economies = Math.round(jours * averageConsumption * pricePerUnit);

    return {
      day: formatShortDate(date),
      economies,
      jours,
    };
  });
}

function buildDailyCravings(cravings: CravingForStats[]): DailyCravingPoint[] {
  const today = startOfDay(new Date());
  const firstVisibleDay = addDays(today, -13);

  return getInclusiveDays(firstVisibleDay, today).map((date) => {
    const dayStart = startOfDay(date);
    const dayEnd = addDays(dayStart, 1);
    const envies = cravings.filter(
      (craving) =>
        craving.occurredAt >= dayStart && craving.occurredAt < dayEnd,
    ).length;

    return {
      day: formatShortDate(date),
      envies,
    };
  });
}

function buildEmotionDistribution(
  cravings: CravingForStats[],
): DistributionPoint[] {
  const counts = new Map<string, number>();

  cravings.forEach((craving) => {
    const label = formatEmotion(craving.emotion);
    counts.set(label, (counts.get(label) || 0) + 1);
  });

  return Array.from(counts.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);
}

function buildResultDistribution({
  helpRequests,
  relapses,
  resistedCravings,
}: {
  helpRequests: number;
  relapses: number;
  resistedCravings: number;
}): DistributionPoint[] {
  return [
    { name: "Resiste", value: resistedCravings },
    { name: "Consomme", value: relapses },
    { name: "Aide", value: helpRequests },
  ];
}

function buildWeeklyEvolution(
  cravings: CravingForStats[],
): WeeklyEvolutionPoint[] {
  const today = startOfDay(new Date());
  const firstWeekStart = addDays(today, -49);

  return Array.from({ length: 8 }, (_, index) => {
    const weekStart = addDays(firstWeekStart, index * 7);
    const weekEnd = addDays(weekStart, 7);
    const weekCravings = cravings.filter(
      (craving) =>
        craving.occurredAt >= weekStart && craving.occurredAt < weekEnd,
    );
    const resisted = weekCravings.filter(isResistedCraving).length;
    const consumed = weekCravings.filter(
      (craving) => craving.result === CravingResult.CONSUMED,
    ).length;
    const help = weekCravings.filter(
      (craving) => craving.result === CravingResult.PENDING,
    ).length;

    return {
      consumed,
      help,
      label: `${formatShortDate(weekStart)} - ${formatShortDate(addDays(weekEnd, -1))}`,
      resisted,
      successRate: calculateSuccessRate(resisted, consumed),
      total: weekCravings.length,
    };
  });
}

function isResistedCraving(craving: Pick<CravingForStats, "result">) {
  return (
    craving.result === CravingResult.RESISTED ||
    craving.result === CravingResult.AVOIDED
  );
}

function calculateSuccessRate(resisted: number, consumed: number) {
  const actionable = resisted + consumed;

  if (actionable === 0) {
    return 0;
  }

  return resisted / actionable;
}

function formatEmotion(emotion: string) {
  const labels: Record<string, string> = {
    colere: "Colère",
    ennui: "Ennui",
    fatigue: "Fatigue",
    habitude: "Habitude",
    "pression sociale": "Pression sociale",
    stress: "Stress",
    tristesse: "Tristesse",
    autre: "Autre",
  };

  return labels[emotion] || emotion.charAt(0).toUpperCase() + emotion.slice(1);
}

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function addDays(date: Date, days: number) {
  const nextDate = new Date(date);
  nextDate.setDate(nextDate.getDate() + days);
  return nextDate;
}

function daysBetween(start: Date, end: Date) {
  const day = 24 * 60 * 60 * 1000;
  return Math.floor((end.getTime() - start.getTime()) / day);
}

function getInclusiveDays(start: Date, end: Date) {
  const days: Date[] = [];
  let current = startOfDay(start);
  const last = startOfDay(end);

  while (current <= last) {
    days.push(current);
    current = addDays(current, 1);
  }

  return days;
}

function maxDate(firstDate: Date, secondDate: Date) {
  return firstDate > secondDate ? firstDate : secondDate;
}

function formatShortDate(date: Date) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "short",
  }).format(date);
}
