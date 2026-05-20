import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { requireAuth } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const user = await requireAuth(["USER"]);

  return (
    <DashboardShell
      description="Ton espace personnel est pret pour suivre les envies, les objectifs et la progression."
      eyebrow="Espace utilisateur"
      name={user.name}
      title="Dashboard AddictLess"
    />
  );
}
