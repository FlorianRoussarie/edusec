import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CravingForm } from "@/components/cravings/craving-form";
import { Badge } from "@/components/ui/badge";
import { requireAuth } from "@/lib/auth/session";
import type { CravingFormResult } from "@/lib/cravings/validation";

export const metadata: Metadata = {
  title: "Declarer une envie",
};

type NewCravingPageProps = {
  searchParams?: Promise<{
    result?: string;
  }>;
};

export default async function NewCravingPage({
  searchParams,
}: NewCravingPageProps) {
  const user = await requireAuth(["USER"]);

  if (!user.onboardingCompletedAt) {
    redirect("/onboarding");
  }

  const params = searchParams ? await searchParams : {};
  const defaultResult = getDefaultResult(params.result);

  return (
    <main className="flex-1 px-6 py-10 md:px-8">
      <section className="mx-auto max-w-5xl space-y-8">
        <div className="rounded-lg border border-border bg-white/88 p-6 shadow-panel md:p-8">
          <div className="max-w-3xl space-y-4">
            <Badge>Declaration d&apos;envie</Badge>
            <h1 className="text-4xl font-semibold leading-tight text-ink-950 sm:text-5xl">
              Note ce qui se passe, sans te juger.
            </h1>
            <p className="text-base leading-8 text-ink-700 sm:text-lg">
              Une envie, une resistance ou une rechute donnent toutes des
              informations utiles. AddictLess enregistre le moment et met a
              jour ton dashboard.
            </p>
          </div>
        </div>

        <CravingForm defaultResult={defaultResult} />
      </section>
    </main>
  );
}

function getDefaultResult(result?: string): CravingFormResult {
  if (result === "consumed") {
    return "CONSUMED";
  }

  if (result === "help") {
    return "ASK_HELP";
  }

  return "RESISTED";
}
