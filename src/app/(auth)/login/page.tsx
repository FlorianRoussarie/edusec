import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Connexion",
};

type LoginPageProps = {
  searchParams: Promise<{
    next?: string;
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { next } = await searchParams;

  return (
    <AuthShell
      description="Connecte-toi pour retrouver ton suivi, ta communaute et tes objectifs."
      title="Connexion"
    >
      <LoginForm nextPath={next} />
    </AuthShell>
  );
}
