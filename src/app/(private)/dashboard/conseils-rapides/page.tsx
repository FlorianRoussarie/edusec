import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { DashboardSection } from "@/components/dashboard/dashboard-section";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { requireAuth } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Conseils rapides",
};

const quickTips = [
  {
    detail:
      "Mets un minuteur court. Pendant ce temps, tu n'as qu'une mission : ne rien decider.",
    title: "Attends 10 minutes",
  },
  {
    detail:
      "Change de piece, sors marcher ou eloigne-toi du declencheur visible.",
    title: "Change de contexte",
  },
  {
    detail:
      "Bois un verre d'eau, respire lentement, pose les pieds au sol et nomme 5 choses autour de toi.",
    title: "Reviens dans le corps",
  },
  {
    detail:
      "Envoie un message, publie une demande d'aide ou lis un post de soutien.",
    title: "Cherche du lien",
  },
];

export default async function QuickTipsPage() {
  const user = await requireAuth(["USER"]);

  if (!user.onboardingCompletedAt) {
    redirect("/onboarding");
  }

  return (
    <main className="flex-1 px-6 py-10 md:px-8">
      <section className="mx-auto max-w-5xl space-y-8">
        <div className="rounded-lg border border-border bg-white/88 p-6 shadow-panel md:p-8">
          <Badge>Aide immediate</Badge>
          <h1 className="mt-4 text-4xl font-semibold leading-tight text-ink-950 sm:text-5xl">
            Quelques minutes pour laisser passer la vague.
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-ink-700 sm:text-lg">
            Ces conseils ne remplacent pas un professionnel. Ils servent a
            rendre les prochaines minutes plus simples et a eviter une decision
            automatique.
          </p>
        </div>

        <DashboardSection title="Plan court anti-envie">
          <div className="grid gap-4 md:grid-cols-2">
            {quickTips.map((tip) => (
              <div
                className="rounded-lg border border-border bg-white/90 p-5 shadow-soft"
                key={tip.title}
              >
                <p className="text-lg font-semibold text-ink-950">
                  {tip.title}
                </p>
                <p className="mt-2 text-sm leading-6 text-ink-600">
                  {tip.detail}
                </p>
              </div>
            ))}
          </div>
        </DashboardSection>

        <DashboardSection title="Respiration 4-2-6">
          <div className="rounded-lg bg-ink-950 p-6 text-white shadow-panel">
            <ol className="grid gap-4 text-sm leading-6 md:grid-cols-4">
              <li>1. Inspire 4 secondes.</li>
              <li>2. Garde l&apos;air 2 secondes.</li>
              <li>3. Expire 6 secondes.</li>
              <li>4. Repete le cycle 5 fois.</li>
            </ol>
          </div>
          <Link
            className={buttonStyles({ className: "mt-5", variant: "primary" })}
            href="/dashboard/envies/nouvelle?result=help"
          >
            Declarer l&apos;envie et demander de l&apos;aide
          </Link>
        </DashboardSection>
      </section>
    </main>
  );
}
