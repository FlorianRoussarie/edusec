import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const foundations = [
  "App Router",
  "TypeScript",
  "Tailwind CSS",
  "Prisma + MySQL",
  "Self-hosting ready",
];

const technicalBlocks = [
  {
    title: "Application",
    detail: "Structure Next.js claire avec layout principal et composants UI de base.",
  },
  {
    title: "Donnees",
    detail: "Prisma est configure pour MySQL via DATABASE_URL.",
  },
  {
    title: "Deploiement",
    detail: "Build standalone prevu pour VPS Ubuntu, Node.js, PM2 ou Docker.",
  },
];

export default function Home() {
  return (
    <main className="flex-1">
      <section className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.08fr_0.92fr] md:items-center md:px-8 md:py-20">
        <div className="space-y-7">
          <Badge>Version 0.1</Badge>
          <div className="space-y-4">
            <h1 className="max-w-3xl text-4xl font-semibold tracking-normal text-ink-950 sm:text-5xl">
              AddictLess
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-ink-700">
              Une base propre pour construire une plateforme d&apos;accompagnement
              serieuse, extensible et deployable hors Vercel.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {foundations.map((item) => (
              <span
                className="rounded-full border border-border bg-white px-3 py-1 text-sm font-medium text-ink-700 shadow-sm"
                key={item}
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-border bg-white p-6 shadow-soft">
          <div className="flex items-center gap-4 border-b border-border pb-5">
            <Image
              alt="AddictLess"
              className="rounded-lg"
              height={72}
              priority
              src="/addictless-mark.svg"
              width={72}
            />
            <div>
              <p className="text-sm font-medium uppercase tracking-wide text-brand">
                Socle technique
              </p>
              <p className="mt-1 text-2xl font-semibold text-ink-950">
                Pret a construire
              </p>
            </div>
          </div>
          <div className="mt-6 grid gap-4">
            {technicalBlocks.map((block) => (
              <Card key={block.title}>
                <CardHeader>
                  <CardTitle>{block.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{block.detail}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
