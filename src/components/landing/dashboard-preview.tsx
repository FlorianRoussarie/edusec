import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { MetricCard } from "@/components/landing/metric-card";

const floatingCards = [
  {
    className: "left-0 top-8 lg:-left-10",
    label: "jours sans consommation",
    value: "18",
  },
  {
    className: "right-0 top-2 lg:-right-8",
    label: "argent economise",
    value: "148 EUR",
  },
  {
    className: "bottom-8 left-2 lg:-left-8",
    label: "envies surmontees",
    value: "42",
  },
  {
    className: "bottom-0 right-3 lg:-right-6",
    label: "badge debloque",
    value: "Calme +",
  },
];

export function DashboardPreview() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="animate-float rounded-lg border border-white/70 bg-white/80 p-4 shadow-panel backdrop-blur md:p-6">
        <div className="rounded-lg border border-border bg-ink-950 p-5 text-white">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Image
                alt=""
                aria-hidden="true"
                className="rounded-md"
                height={44}
                priority
                src="/addictless-mark.svg"
                width={44}
              />
              <div>
                <p className="text-sm text-white/60">Dashboard</p>
                <p className="text-lg font-semibold">Parcours tabac actif</p>
              </div>
            </div>
            <Badge className="border-white/15 bg-white/10 text-white">
              + stable
            </Badge>
          </div>
          <div className="mt-8 space-y-5">
            <div>
              <div className="mb-2 flex items-center justify-between text-sm text-white/70">
                <span>Objectif du mois</span>
                <span>78%</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-brand-light via-sun to-rose" />
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg bg-white/10 p-4">
                <p className="text-sm text-white/60">Streak actuel</p>
                <p className="mt-2 text-3xl font-semibold">18 jours</p>
              </div>
              <div className="rounded-lg bg-white/10 p-4">
                <p className="text-sm text-white/60">Soutiens recus</p>
                <p className="mt-2 text-3xl font-semibold">27</p>
              </div>
            </div>
            <div className="rounded-lg bg-white p-4 text-ink-950">
              <p className="text-sm font-medium text-brand">
                Message communaute
              </p>
              <p className="mt-2 text-sm leading-6 text-ink-700">
                &quot;Une envie dure rarement aussi longtemps qu&apos;elle le promet.
                Tiens dix minutes, on reste avec toi.&quot;
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="pointer-events-none mt-4 grid gap-3 sm:grid-cols-2 lg:mt-0">
        {floatingCards.map((card) => (
          <MetricCard
            className={`lg:absolute lg:w-44 ${card.className}`}
            key={card.label}
            label={card.label}
            value={card.value}
          />
        ))}
      </div>
    </div>
  );
}
