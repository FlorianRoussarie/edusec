import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { OnboardingForm } from "@/components/onboarding/onboarding-form";
import { requireAuth } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Onboarding",
};

export default async function OnboardingPage() {
  const user = await requireAuth(["USER"]);

  if (user.onboardingCompletedAt) {
    redirect("/dashboard");
  }

  return (
    <main className="flex-1 px-6 py-10 md:px-8">
      <section className="mx-auto max-w-6xl space-y-8">
        <div className="rounded-lg border border-border bg-white/88 p-6 shadow-panel md:p-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-brand">
              Configuration du parcours
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-ink-950 sm:text-5xl">
              Avant le dashboard, on pose un cadre simple et utile.
            </h1>
            <p className="text-base leading-8 text-ink-700 sm:text-lg">
              Quelques informations suffisent pour personnaliser ton suivi,
              calculer tes premiers reperes et creer des objectifs atteignables.
            </p>
          </div>
        </div>

        <OnboardingForm name={user.name} />
      </section>
    </main>
  );
}
