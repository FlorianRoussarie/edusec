import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export const metadata: Metadata = {
  title: "Mot de passe oublie",
};

type ForgotPasswordPageProps = {
  searchParams: Promise<{
    token?: string;
  }>;
};

export default async function ForgotPasswordPage({
  searchParams,
}: ForgotPasswordPageProps) {
  const { token } = await searchParams;

  if (token) {
    return (
      <AuthShell
        description="Choisis un nouveau mot de passe pour securiser ton compte."
        title="Nouveau mot de passe"
      >
        <ResetPasswordForm token={token} />
      </AuthShell>
    );
  }

  return (
    <AuthShell
      description="Indique ton email. Si un compte existe, un lien de reinitialisation sera genere."
      title="Mot de passe oublie"
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
