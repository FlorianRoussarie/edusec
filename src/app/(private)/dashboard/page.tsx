import {
  CravingResult,
  GoalStatus,
  PostStatus,
  UserAddictionStatus,
} from "@prisma/client";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import {
  DashboardEmptyState,
  DashboardSection,
} from "@/components/dashboard/dashboard-section";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { DashboardStatCard } from "@/components/dashboard/dashboard-stat-card";
import { QuickActionGrid } from "@/components/dashboard/quick-action-grid";
import { Badge } from "@/components/ui/badge";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Dashboard",
};

const currencyFormatter = new Intl.NumberFormat("fr-FR", {
  currency: "EUR",
  maximumFractionDigits: 0,
  style: "currency",
});

const numberFormatter = new Intl.NumberFormat("fr-FR", {
  maximumFractionDigits: 0,
});

const cravingResultLabels: Record<CravingResult, string> = {
  AVOIDED: "Evitee",
  CONSUMED: "Consommee",
  PENDING: "En cours",
  RESISTED: "Resistee",
};

const quickActions = [
  {
    description: "Note l'intensite, le lieu et ce que tu ressens maintenant.",
    href: "/dashboard/envies/nouvelle",
    label: "Déclarer une envie",
    primary: true,
  },
  {
    description: "Garde une trace sans culpabilite pour comprendre le contexte.",
    href: "/dashboard/envies/nouvelle?result=consumed",
    label: "J’ai consommé",
  },
  {
    description: "Transforme une victoire courte en progression visible.",
    href: "/dashboard/envies/nouvelle?result=resisted",
    label: "J’ai résisté",
  },
  {
    description: "Pose tes mots sur la journee et tes declencheurs.",
    href: "#objectif-du-jour",
    label: "Écrire dans mon journal",
  },
  {
    description: "Reviens vers la communaute quand la motivation baisse.",
    href: "/dashboard/envies/nouvelle?result=help",
    label: "Demander du soutien",
  },
  {
    description: "Consulte tes series, economies et consommations evitees.",
    href: "/dashboard/stats",
    label: "Voir mes statistiques",
  },
];

type DashboardPageProps = {
  searchParams?: Promise<{
    craving?: string;
  }>;
};

export default async function DashboardPage({
  searchParams,
}: DashboardPageProps) {
  const user = await requireAuth(["USER"]);
  const params = searchParams ? await searchParams : {};

  if (!user.onboardingCompletedAt) {
    redirect("/onboarding");
  }

  const [
    activeUserAddiction,
    fallbackUserAddiction,
    recentCravings,
    recentPosts,
    recentBadges,
  ] = await Promise.all([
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
      include: {
        userAddiction: {
          include: {
            addiction: true,
          },
        },
      },
      orderBy: {
        occurredAt: "desc",
      },
      take: 4,
      where: {
        userId: user.id,
      },
    }),
    prisma.post.findMany({
      orderBy: {
        createdAt: "desc",
      },
      select: {
        author: {
          select: {
            name: true,
          },
        },
        content: true,
        createdAt: true,
        id: true,
        title: true,
      },
      take: 3,
      where: {
        status: PostStatus.PUBLISHED,
      },
    }),
    prisma.userBadge.findMany({
      include: {
        badge: true,
      },
      orderBy: {
        earnedAt: "desc",
      },
      take: 4,
      where: {
        userId: user.id,
      },
    }),
  ]);

  const primaryUserAddiction = activeUserAddiction ?? fallbackUserAddiction;

  const activeGoal = primaryUserAddiction
    ? await prisma.goal.findFirst({
        orderBy: [{ targetDate: "asc" }, { createdAt: "asc" }],
        where: {
          status: GoalStatus.ACTIVE,
          userAddictionId: primaryUserAddiction.id,
          userId: user.id,
        },
      })
    : null;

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
  const currentStreak = daysWithoutConsumption;
  const bestStreak = Math.max(
    primaryUserAddiction?.bestStreak ?? 0,
    currentStreak,
  );
  const resistedCravings = recentCravings.filter(
    (craving) =>
      craving.result === CravingResult.RESISTED ||
      craving.result === CravingResult.AVOIDED,
  ).length;

  const motivationMessage = buildMotivationMessage({
    addictionName: primaryUserAddiction?.addiction.name,
    daysWithoutConsumption,
    moneySaved,
    resistedCravings,
  });

  return (
    <DashboardShell
      description="Ton espace personnel affiche maintenant tes donnees de suivi, tes objectifs et les signaux de soutien."
      eyebrow="Espace utilisateur"
      name={user.name}
      title="Dashboard AddictLess"
    >
      <div className="space-y-8">
        {params.craving ? (
          <div className="rounded-lg border border-brand/20 bg-brand/10 p-4 text-sm leading-6 text-brand">
            {getCravingConfirmation(params.craving)}
          </div>
        ) : null}

        <section
          className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
          id="statistiques"
        >
          <DashboardStatCard
            description={primaryUserAddiction ? primaryUserAddiction.addiction.name : "Parcours a configurer"}
            label="Jours sans consommation"
            tone="dark"
            value={numberFormatter.format(daysWithoutConsumption)}
          />
          <DashboardStatCard
            description="Basee sur ta consommation moyenne et ton prix unitaire."
            label="Argent economise"
            value={currencyFormatter.format(moneySaved)}
          />
          <DashboardStatCard
            description="Estimation depuis le debut de ton parcours."
            label="Consommations evitees"
            value={numberFormatter.format(avoidedConsumptions)}
          />
          <DashboardStatCard
            label="Serie actuelle"
            value={`${numberFormatter.format(currentStreak)} jours`}
          />
          <DashboardStatCard
            label="Meilleure serie"
            value={`${numberFormatter.format(bestStreak)} jours`}
          />
          <DashboardStatCard
            description="Envies recentes resistees ou evitees."
            label="Victoires recentes"
            value={numberFormatter.format(resistedCravings)}
          />
        </section>

        <section className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
          <DashboardSection
            description="Le prochain petit cap a garder en vue aujourd'hui."
            id="objectif-du-jour"
            isEmpty={!activeGoal}
            title="Objectif du jour"
            empty={
              <DashboardEmptyState title="Aucun objectif actif">
                Tes premiers objectifs seront crees automatiquement pendant
                l&apos;onboarding, puis enrichis au fil du parcours.
              </DashboardEmptyState>
            }
          >
            {activeGoal ? (
              <div className="rounded-lg border border-border bg-mist/60 p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-lg font-semibold text-ink-950">
                      {activeGoal.title}
                    </p>
                    {activeGoal.description ? (
                      <p className="mt-2 text-sm leading-6 text-ink-600">
                        {activeGoal.description}
                      </p>
                    ) : null}
                  </div>
                  <Badge>
                    {activeGoal.targetDate
                      ? formatDate(activeGoal.targetDate)
                      : "Aujourd'hui"}
                  </Badge>
                </div>
                {activeGoal.targetValue ? (
                  <p className="mt-4 text-sm text-ink-700">
                    Cible : {activeGoal.targetValue}{" "}
                    {activeGoal.targetUnit || ""}
                  </p>
                ) : null}
              </div>
            ) : null}
          </DashboardSection>

          <DashboardSection
            description="Un rappel adapte a ta progression actuelle."
            title="Message de motivation"
          >
            <div className="rounded-lg bg-ink-950 p-5 text-white shadow-panel">
              <p className="text-xl font-semibold leading-8">
                {motivationMessage}
              </p>
              <p className="mt-4 text-sm leading-6 text-white/70">
                Avance par prochaines minutes, pas par perfection. Ton dashboard
                est la pour rendre chaque effort visible.
              </p>
            </div>
          </DashboardSection>
        </section>

        <DashboardSection
          description="Des raccourcis pour les moments importants du parcours."
          title="Actions rapides"
        >
          <QuickActionGrid actions={quickActions} />
        </DashboardSection>

        <section className="grid gap-5 xl:grid-cols-3">
          <DashboardSection
            description="Les derniers moments notes dans ton parcours."
            id="envies-recentes"
            isEmpty={recentCravings.length === 0}
            title="Envies recentes"
            empty={
              <DashboardEmptyState title="Aucune envie enregistree">
                Quand une envie arrive, tu pourras la noter ici pour comprendre
                les emotions, lieux et resultats associes.
              </DashboardEmptyState>
            }
          >
            <div className="space-y-3">
              {recentCravings.map((craving) => (
                <div
                  className="rounded-lg border border-border bg-white/80 p-4"
                  key={craving.id}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-ink-950">
                        Intensite {craving.intensity}/10
                      </p>
                      <p className="mt-1 text-sm text-ink-600">
                        {craving.emotion}
                        {craving.location ? ` - ${craving.location}` : ""}
                      </p>
                    </div>
                    <Badge>{cravingResultLabels[craving.result]}</Badge>
                  </div>
                  <p className="mt-3 text-xs text-ink-600">
                    {formatDate(craving.occurredAt)} -{" "}
                    {craving.userAddiction.addiction.name}
                  </p>
                </div>
              ))}
            </div>
          </DashboardSection>

          <DashboardSection
            description="Les derniers messages de la communaute AddictLess."
            id="communaute"
            isEmpty={recentPosts.length === 0}
            title="Derniers posts communautaires"
            empty={
              <DashboardEmptyState title="Aucun post pour le moment">
                Les messages de soutien et partages d&apos;experience apparaitront
                ici quand la communaute commencera a publier.
              </DashboardEmptyState>
            }
          >
            <div className="space-y-3">
              {recentPosts.map((post) => (
                <article
                  className="rounded-lg border border-border bg-white/80 p-4"
                  key={post.id}
                >
                  <p className="font-semibold text-ink-950">{post.title}</p>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-ink-600">
                    {post.content}
                  </p>
                  <p className="mt-3 text-xs text-ink-600">
                    {post.author.name} - {formatDate(post.createdAt)}
                  </p>
                </article>
              ))}
            </div>
          </DashboardSection>

          <DashboardSection
            description="Les recompenses obtenues recemment."
            isEmpty={recentBadges.length === 0}
            title="Derniers badges obtenus"
            empty={
              <DashboardEmptyState title="Aucun badge debloque">
                Tes badges apparaitront ici quand tu franchiras tes premiers
                caps de suivi, de serie ou de communaute.
              </DashboardEmptyState>
            }
          >
            <div className="space-y-3">
              {recentBadges.map((userBadge) => (
                <div
                  className="rounded-lg border border-border bg-white/80 p-4"
                  key={userBadge.id}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-ink-950">
                      {userBadge.badge.name}
                    </p>
                    <Badge>{userBadge.badge.category.toLowerCase()}</Badge>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-ink-600">
                    {userBadge.badge.description}
                  </p>
                  <p className="mt-3 text-xs text-ink-600">
                    Obtenu le {formatDate(userBadge.earnedAt)}
                  </p>
                </div>
              ))}
            </div>
          </DashboardSection>
        </section>
      </div>
    </DashboardShell>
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
  const today = new Date();
  const todayAtMidnight = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );
  const startAtMidnight = new Date(
    startDate.getFullYear(),
    startDate.getMonth(),
    startDate.getDate(),
  );
  const daysFromStart = Math.max(
    0,
    Math.floor((todayAtMidnight.getTime() - startAtMidnight.getTime()) / day),
  );

  return Math.max(currentStreak, daysFromStart);
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "short",
  }).format(date);
}

function buildMotivationMessage({
  addictionName,
  daysWithoutConsumption,
  moneySaved,
  resistedCravings,
}: {
  addictionName?: string;
  daysWithoutConsumption: number;
  moneySaved: number;
  resistedCravings: number;
}) {
  if (!addictionName) {
    return "Ton espace est pret. Configure ton parcours pour transformer tes efforts en progression visible.";
  }

  if (daysWithoutConsumption >= 7) {
    return `Deja ${daysWithoutConsumption} jours sur ton parcours ${addictionName.toLowerCase()}. Tu construis quelque chose de solide.`;
  }

  if (resistedCravings > 0) {
    return `${resistedCravings} envie${resistedCravings > 1 ? "s" : ""} surmontee${resistedCravings > 1 ? "s" : ""} recemment. C'est exactement ce genre de moment qui fait avancer.`;
  }

  if (moneySaved > 0) {
    return `${currencyFormatter.format(moneySaved)} economises depuis le debut. Chaque petit choix compte vraiment.`;
  }

  return `Ton parcours ${addictionName.toLowerCase()} commence maintenant. Un prochain bon choix suffit pour avancer.`;
}

function getCravingConfirmation(result: string) {
  if (result === "consumed") {
    return "Rechute enregistree. Le dashboard est mis a jour sans jugement : on comprend, puis on repart.";
  }

  if (result === "ask_help") {
    return "Demande d'aide enregistree. Tu as choisi de ne pas rester seul avec cette envie, c'est deja une action forte.";
  }

  return "Envie enregistree. Chaque resistance devient une donnee utile et une victoire visible.";
}
