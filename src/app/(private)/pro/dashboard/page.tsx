import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { requireAuth } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Espace professionnel",
};

export default async function ProDashboardPage() {
  const user = await requireAuth(["PROFESSIONAL"]);

  return (
    <DashboardShell
      description="Ton espace professionnel est pret pour accompagner les utilisateurs et gerer ton profil."
      eyebrow="Espace professionnel"
      name={user.name}
      title="Dashboard professionnel"
    />
  );
}
