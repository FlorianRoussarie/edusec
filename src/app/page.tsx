import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button, buttonStyles } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const stats = [
  { value: "24/7", label: "un espace accessible quand l'envie monte" },
  { value: "3", label: "leviers : suivi, soutien, progression" },
  { value: "0", label: "jugement dans l'accompagnement" },
];

const features = [
  {
    title: "Plan d'arret clair",
    detail:
      "Un cadre progressif pour preparer les premiers jours, noter les declencheurs et garder le cap.",
  },
  {
    title: "Journal des envies",
    detail:
      "Des reperes simples pour comprendre les moments sensibles et transformer les petites victoires en habitudes.",
  },
  {
    title: "Communaute motivee",
    detail:
      "Un espace pense pour partager les etapes importantes, demander du soutien et rester entoure.",
  },
  {
    title: "Ressources accessibles",
    detail:
      "Des contenus courts, rassurants et actionnables pour avancer sans jargon medical froid.",
  },
];

const steps = [
  {
    step: "01",
    title: "Comprendre",
    detail: "Identifier son rythme, ses habitudes et ses moments a risque.",
  },
  {
    step: "02",
    title: "Agir",
    detail: "Construire un plan concret, mesurable et tenable au quotidien.",
  },
  {
    step: "03",
    title: "Tenir",
    detail: "Rester connecte a une communaute et celebrer les progres.",
  },
];

const plans = [
  {
    name: "Starter",
    price: "0 EUR",
    badge: "Pour commencer",
    features: ["Suivi de base", "Ressources essentielles", "Acces communaute"],
  },
  {
    name: "Plus",
    price: "4,90 EUR",
    badge: "Populaire",
    features: ["Objectifs avances", "Statistiques detaillees", "Rituels anti-envie"],
  },
  {
    name: "Collectif",
    price: "9,90 EUR",
    badge: "Equipe",
    features: ["Groupes prives", "Defis communs", "Parcours multi-addictions"],
  },
];

export default function Home() {
  return (
    <main className="flex-1 overflow-hidden">
      <section className="relative mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-7xl gap-12 px-6 py-12 md:grid-cols-[1.02fr_0.98fr] md:items-center md:px-8 lg:py-20">
        <div className="animate-fade-up space-y-8">
          <Badge>Plateforme d&apos;accompagnement</Badge>
          <div className="space-y-5">
            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-normal text-ink-950 sm:text-6xl lg:text-7xl">
              Arreter le tabac devient plus simple quand on n&apos;avance pas seul.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-ink-700 sm:text-xl">
              AddictLess pose un cadre moderne, motivant et communautaire pour
              reprendre la main un jour apres l&apos;autre, sans culpabiliser.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              className={buttonStyles({ size: "lg", variant: "primary" })}
              href="#abonnements"
            >
              Voir les offres
            </Link>
            <Link
              className={buttonStyles({ size: "lg", variant: "secondary" })}
              href="#communaute"
            >
              Rejoindre la communaute
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {stats.map((item) => (
              <div
                className="rounded-lg border border-border bg-white/80 p-4 shadow-soft backdrop-blur"
                key={item.label}
              >
                <p className="text-3xl font-semibold text-ink-950">
                  {item.value}
                </p>
                <p className="mt-2 text-sm leading-5 text-ink-600">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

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
                  <p className="text-sm text-white/60">Aujourd&apos;hui</p>
                  <p className="text-lg font-semibold">Jour 8 sans cigarette</p>
                </div>
              </div>
              <Badge className="border-white/15 bg-white/10 text-white">
                + calme
              </Badge>
            </div>
            <div className="mt-8 space-y-5">
              <div>
                <div className="mb-2 flex items-center justify-between text-sm text-white/70">
                  <span>Objectif hebdo</span>
                  <span>72%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-brand-light via-sun to-rose" />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg bg-white/10 p-4">
                  <p className="text-sm text-white/60">Envies traversees</p>
                  <p className="mt-2 text-3xl font-semibold">14</p>
                </div>
                <div className="rounded-lg bg-white/10 p-4">
                  <p className="text-sm text-white/60">Soutiens recus</p>
                  <p className="mt-2 text-3xl font-semibold">6</p>
                </div>
              </div>
              <div className="rounded-lg bg-white p-4 text-ink-950">
                <p className="text-sm font-medium text-brand">
                  Message communaute
                </p>
                <p className="mt-2 text-sm leading-6 text-ink-700">
                  &quot;Respire, bois un verre d&apos;eau, attends dix minutes. Tu as deja
                  gagne cette envie plusieurs fois.&quot;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-white/78 py-14" id="methode">
        <div className="mx-auto grid w-full max-w-7xl gap-5 px-6 md:grid-cols-3 md:px-8">
          {steps.map((item) => (
            <Card className="bg-white/90 shadow-soft" key={item.step}>
              <CardHeader>
                <span className="text-sm font-semibold text-sun">
                  {item.step}
                </span>
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p>{item.detail}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-20 md:px-8" id="parcours">
        <div className="mb-10 max-w-3xl space-y-3">
          <Badge>Parcours tabac</Badge>
          <h2 className="text-3xl font-semibold text-ink-950 sm:text-4xl">
            Un accompagnement pense pour les vrais moments de la journee.
          </h2>
          <p className="text-lg leading-8 text-ink-700">
            La premiere version produit se concentre sur le tabac, avec une
            base extensible pour accueillir d&apos;autres addictions plus tard.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card
              className="group min-h-56 bg-white/90 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-panel"
              key={feature.title}
            >
              <CardHeader>
                <div className="mb-4 h-2 w-12 rounded-full bg-gradient-to-r from-brand via-sky to-sun transition group-hover:w-20" />
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p>{feature.detail}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-ink-950 py-20 text-white" id="abonnements">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-8">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <Badge className="border-white/15 bg-white/10 text-white">
                Abonnements
              </Badge>
              <h2 className="text-3xl font-semibold sm:text-4xl">
                Des offres lisibles pour avancer a son rythme.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-white/60">
              Les prix servent de base de presentation pour la landing. Les
              modalites finales pourront evoluer avec le produit.
            </p>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {plans.map((plan) => (
              <Card
                className="border-white/10 bg-white/10 p-6 text-white shadow-none"
                key={plan.name}
              >
                <CardHeader>
                  <Badge className="border-white/15 bg-white/10 text-white">
                    {plan.badge}
                  </Badge>
                  <CardTitle className="mt-5 text-2xl text-white">
                    {plan.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-white/70">
                  <p className="mb-6 text-4xl font-semibold text-white">
                    {plan.price}
                    <span className="text-base font-medium text-white/50">
                      {" "}
                      /mois
                    </span>
                  </p>
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li className="flex gap-3" key={feature}>
                        <span className="mt-2 h-2 w-2 rounded-full bg-sun" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="mt-8 w-full" type="button" variant="light">
                    S&apos;inscrire bientot
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-6 py-20 md:grid-cols-[0.9fr_1.1fr] md:px-8" id="communaute">
        <div className="space-y-4">
          <Badge>Communaute</Badge>
          <h2 className="text-3xl font-semibold text-ink-950 sm:text-4xl">
            Un espace pour rester motive entre deux grandes decisions.
          </h2>
          <p className="text-lg leading-8 text-ink-700">
            AddictLess doit aider a transformer l&apos;arret en experience partagee :
            encouragements, rituels, ressources et progression visible.
          </p>
        </div>
        <form className="rounded-lg border border-border bg-white p-6 shadow-panel">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input aria-label="Prenom" placeholder="Prenom" />
            <Input aria-label="Email" placeholder="Email" type="email" />
          </div>
          <Textarea
            aria-label="Motivation"
            className="mt-4"
            placeholder="Qu'est-ce qui t'aiderait le plus dans ton arret ?"
          />
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-6 text-ink-600">
              Liste d&apos;attente, retours utilisateurs et communaute pilote.
            </p>
            <Button type="button">Rejoindre</Button>
          </div>
        </form>
      </section>
    </main>
  );
}
