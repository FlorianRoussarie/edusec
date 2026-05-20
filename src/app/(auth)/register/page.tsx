import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Inscription",
};

export default function RegisterPage() {
  return (
    <AuthShell
      description="Cree un compte pour demarrer un parcours personnel ou professionnel."
      title="Creer un compte"
    >
      <RegisterForm />
    </AuthShell>
  );
}
