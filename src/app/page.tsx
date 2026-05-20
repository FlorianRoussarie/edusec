import Link from "next/link";
import {
  DashboardPreview,
  FaqItem,
  FeatureCard,
  MetricCard,
  PricingCard,
  SectionHeading,
} from "@/components/landing";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const keyNumbers = [
  { value: "18", label: "jours moyens vises par les premiers parcours" },
  { value: "3 min", label: "pour noter une envie et choisir une action" },
  { value: "24/7", label: "un espace ouvert quand le moment est difficile" },
  { value: "0", label: "jugement dans les echanges communautaires" },
];

const features = [
  {
    title: "Suivi des addictions",
    detail:
      "Ajoute le tabac aujourd'hui, puis d'autres addictions demain, avec une progression lisible et des objectifs adaptes.",
  },
  {
    title: "Journal des envies",
    detail:
      "Note l'intensite, l'emotion, le lieu et le resultat pour comprendre les declencheurs au lieu de les subir.",
  },
  {
    title: "Objectifs et streaks",
    detail:
      "Transforme l'arret en etapes visibles : jours gagnes, argent economise, badges et meilleures series.",
  },
  {
    title: "Communaute moderee",
    detail:
      "Publie, commente, aime et signale dans un espace pense pour le soutien, pas pour la pression sociale.",
  },
  {
    title: "Ressources utiles",
    detail:
      "Articles courts, conseils concrets et contenus relies aux addictions suivies, sans ton medical froid.",
  },
  {
    title: "Espace pro",
    detail:
      "Les professionnels verifies peuvent accompagner, repondre et creer une relation plus rassurante.",
  },
];

const steps = [
  {
    number: "01",
    title: "Choisis ton parcours",
    detail:
      "Commence avec le tabac, renseigne ta consommation de depart et fixe une date claire.",
  },
  {
    number: "02",
    title: "Traverse les envies",
    detail:
      "Quand l'envie monte, note ce qui se passe, choisis une action courte et suis le resultat.",
  },
  {
    number: "03",
    title: "Reste entoure",
    detail:
      "Rejoins la communaute, partage tes victoires et demande un coup de main dans les moments sensibles.",
  },
];

const communitySignals = [
  "Groupes par objectif",
  "Posts d'encouragement",
  "Badges partages",
  "Signalements moderation",
];

const professionalSignals = [
  "Profils verifies",
  "Messagerie securisee",
  "Ressources recommandees",
  "Suivi sans jugement",
];

const plans = [
  {
    cta: "Commencer",
    description: "Pour poser les bases et demarrer un premier parcours.",
    features: [
      "Suivi d'une addiction",
      "Journal des envies",
      "Acces communaute",
      "Badges essentiels",
    ],
    name: "Free",
    price: "0 EUR",
    tag: "Accessible",
  },
  {
    cta: "Choisir Plus",
    description: "Pour suivre finement sa progression et garder le rythme.",
    features: [
      "Addictions multiples",
      "Statistiques avancees",
      "Objectifs personnalises",
      "Rituels anti-envie",
    ],
    highlighted: true,
    name: "Plus",
    price: "4,90 EUR",
    tag: "Populaire",
  },
  {
    cta: "Parler a un pro",
    description: "Pour ajouter un soutien professionnel au parcours.",
    features: [
      "Messagerie professionnelle",
      "Profil pro verifie",
      "Ressources ciblees",
      "Priorite support",
    ],
    name: "Pro Support",
    price: "12,90 EUR",
    tag: "Accompagne",
  },
];

const faqs = [
  {
    question: "AddictLess remplace-t-il un professionnel de sante ?",
    answer:
      "Non. AddictLess aide a suivre, comprendre et rester entoure. Pour une situation medicale, un avis professionnel reste indispensable.",
  },
  {
    question: "Le service concerne uniquement le tabac ?",
    answer:
      "La premiere version est centree sur le tabac, mais le schema produit est pense pour ajouter d'autres addictions progressivement.",
  },
  {
    question: "Comment la communaute reste-t-elle saine ?",
    answer:
      "Les posts, commentaires, likes et signalements sont prevus dans le modele pour permettre moderation et espaces plus fiables.",
  },
  {
    question: "Est-ce compatible avec un VPS Oracle Cloud ?",
    answer:
      "Oui. L'application utilise Next.js, Prisma, MySQL et des variables d'environnement, avec une architecture self-hosted.",
  },
];

export default function Home() {
  return (
    <main className="flex-1 overflow-hidden">
      <section className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl gap-14 px-6 py-12 md:grid-cols-[1fr_0.95fr] md:items-center md:px-8 lg:py-20">
        <div className="min-w-0 animate-fade-up space-y-8">
          <Badge>Plateforme de soutien et de progression</Badge>
          <div className="space-y-5">
            <h1
              aria-label="Arrête tes addictions avec une communauté qui te soutient vraiment."
              className="max-w-4xl text-4xl font-semibold leading-[1.05] tracking-normal text-ink-950 sm:text-6xl lg:text-7xl"
            >
              <span className="block">Arrête tes </span>
              <span className="block">addictions avec </span>
              <span className="block">une communauté </span>
              <span className="block">qui te soutient </span>
              <span className="block">vraiment.</span>
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-ink-700 sm:text-xl">
              AddictLess t&apos;aide a suivre tes jours sans consommation, comprendre
              tes envies, rester motive et trouver du soutien quand le moment
              devient fragile.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              className={buttonStyles({ size: "lg", variant: "primary" })}
              href="/register"
            >
              Commencer gratuitement
            </Link>
            <Link
              className={buttonStyles({ size: "lg", variant: "secondary" })}
              href="#fonctionnalites"
            >
              Découvrir la plateforme
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <MetricCard label="parcours pilote" value="Tabac" />
            <MetricCard label="signalements moderation" value="Inclus" />
            <MetricCard label="profils pro verifies" value="Pret" />
          </div>
        </div>

        <DashboardPreview />
      </section>

      <section className="border-y border-border bg-white/78 py-14" id="chiffres">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 md:grid-cols-4 md:px-8">
          {keyNumbers.map((item) => (
            <MetricCard key={item.label} label={item.label} value={item.value} />
          ))}
        </div>
      </section>

      <section
        className="mx-auto max-w-7xl px-6 py-20 md:px-8"
        id="fonctionnalites"
      >
        <div className="mb-10 max-w-3xl">
          <SectionHeading
            description="Une base produit serieuse pour accompagner l'arret, sans transformer l'app en outil froid ou culpabilisant."
            eyebrow="Fonctionnalites"
            title="Tout ce qu'il faut pour avancer jour apres jour."
          />
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard
              detail={feature.detail}
              key={feature.title}
              title={feature.title}
            />
          ))}
        </div>
      </section>

      <section className="bg-white/76 py-20" id="comment-ca-marche">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <SectionHeading
            align="center"
            description="L'objectif est de rendre les prochaines minutes plus simples, puis de transformer ces minutes en progression visible."
            eyebrow="Comment ca marche ?"
            title="Un parcours en trois mouvements."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {steps.map((step) => (
              <div
                className="rounded-lg border border-border bg-white p-6 shadow-soft"
                key={step.number}
              >
                <p className="text-sm font-semibold text-sun">{step.number}</p>
                <h3 className="mt-4 text-xl font-semibold text-ink-950">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-ink-600">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="mx-auto grid max-w-7xl gap-8 px-6 py-20 md:grid-cols-[0.95fr_1.05fr] md:items-center md:px-8"
        id="communaute"
      >
        <SectionHeading
          description="La communaute AddictLess est pensee pour les moments ou la motivation seule ne suffit plus : demander, encourager, recevoir."
          eyebrow="Communaute"
          title="Un espace vivant pour ne pas porter l'arret tout seul."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {communitySignals.map((signal) => (
            <div
              className="rounded-lg border border-border bg-white/90 p-5 shadow-soft"
              key={signal}
            >
              <div className="mb-4 h-2 w-10 rounded-full bg-gradient-to-r from-brand to-sun" />
              <h3 className="text-lg font-semibold text-ink-950">{signal}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-600">
                Un point d&apos;appui concret pour garder le lien et continuer quand
                la journee devient moins simple.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink-950 py-20 text-white" id="professionnels">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-[1fr_1fr] md:items-center md:px-8">
          <div className="space-y-5">
            <Badge className="border-white/15 bg-white/10 text-white">
              Professionnels
            </Badge>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Des professionnels verifies pour renforcer le soutien.
            </h2>
            <p className="text-base leading-8 text-white/70 sm:text-lg">
              AddictLess prevoit un espace dedie aux professionnels :
              verification, messagerie, contenus utiles et accompagnement plus
              structure quand l&apos;utilisateur en a besoin.
            </p>
            <Link
              className={buttonStyles({ size: "lg", variant: "light" })}
              href="/register"
            >
              Creer un compte pro
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {professionalSignals.map((signal) => (
              <div
                className="rounded-lg border border-white/10 bg-white/10 p-5"
                key={signal}
              >
                <h3 className="text-lg font-semibold text-white">{signal}</h3>
                <p className="mt-3 text-sm leading-6 text-white/70">
                  Une fonctionnalite pensee pour garder un cadre humain, fiable
                  et compatible avec la moderation.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-8" id="abonnements">
        <SectionHeading
          align="center"
          description="Des offres simples pour commencer sans friction, puis ajouter plus de suivi ou d'accompagnement quand le besoin apparait."
          eyebrow="Abonnements"
          title="Choisis le niveau de soutien qui te correspond."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <PricingCard
              cta={plan.cta}
              description={plan.description}
              features={plan.features}
              highlighted={plan.highlighted}
              key={plan.name}
              name={plan.name}
              price={plan.price}
              tag={plan.tag}
            />
          ))}
        </div>
      </section>

      <section className="bg-white/78 py-20" id="faq">
        <div className="mx-auto max-w-5xl px-6 md:px-8">
          <SectionHeading
            align="center"
            description="Les premieres questions importantes avant de rejoindre AddictLess."
            eyebrow="FAQ"
            title="Simple, clair, sans promesse magique."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {faqs.map((faq) => (
              <FaqItem
                answer={faq.answer}
                key={faq.question}
                question={faq.question}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-8" id="newsletter">
        <div className="grid gap-8 rounded-lg border border-border bg-white/90 p-6 shadow-panel md:grid-cols-[1fr_0.9fr] md:items-center md:p-8">
          <div className="space-y-4">
            <Badge>Newsletter</Badge>
            <h2 className="text-3xl font-semibold text-ink-950 sm:text-4xl">
              Reçois les prochaines avancees d&apos;AddictLess.
            </h2>
            <p className="text-sm leading-6 text-ink-600">
              Conseils produit, ouverture de la beta, nouveaux parcours et
              ressources pour construire une plateforme vraiment utile.
            </p>
          </div>
          <form className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <Input
              aria-label="Email newsletter"
              placeholder="ton.email@example.com"
              type="email"
            />
            <button className={buttonStyles({ variant: "primary" })} type="button">
              S&apos;inscrire
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
