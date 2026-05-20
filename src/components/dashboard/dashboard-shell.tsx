import { LogoutButton } from "@/components/auth/logout-button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type DashboardShellProps = {
  children?: React.ReactNode;
  description: string;
  eyebrow: string;
  name: string;
  title: string;
};

export function DashboardShell({
  children,
  description,
  eyebrow,
  name,
  title,
}: DashboardShellProps) {
  return (
    <main className="flex-1 px-6 py-12 md:px-8">
      <section className="mx-auto w-full max-w-6xl space-y-8">
        <div className="flex flex-col gap-5 rounded-lg border border-border bg-white/88 p-6 shadow-panel md:flex-row md:items-center md:justify-between">
          <div className="space-y-3">
            <Badge>{eyebrow}</Badge>
            <div>
              <h1 className="text-3xl font-semibold text-ink-950 sm:text-4xl">
                {title}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-600">
                Bonjour {name}. {description}
              </p>
            </div>
          </div>
          <LogoutButton />
        </div>
        {children ?? (
          <div className="grid gap-5 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Session securisee</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Cette page est protegee par cookie HTTP-only signe.</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Redirection par role</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Chaque profil arrive automatiquement dans son espace.</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Compatible VPS</CardTitle>
              </CardHeader>
              <CardContent>
                <p>La configuration passe par les variables d&apos;environnement.</p>
              </CardContent>
            </Card>
          </div>
        )}
      </section>
    </main>
  );
}
