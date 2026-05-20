import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { requireAuth } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Administration",
};

export default async function AdminDashboardPage() {
  const user = await requireAuth(["ADMIN"]);

  return (
    <DashboardShell
      description="Tu peux preparer la moderation, les contenus et la supervision de la plateforme."
      eyebrow="Administration"
      name={user.name}
      title="Dashboard admin"
    />
  );
}
