"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginAction } from "@/app/(auth)/actions";
import { FormMessage } from "@/components/auth/form-message";
import { SubmitButton } from "@/components/auth/submit-button";
import { Input } from "@/components/ui/input";
import { initialAuthActionState } from "@/lib/auth/action-state";

type LoginFormProps = {
  nextPath?: string;
};

export function LoginForm({ nextPath }: LoginFormProps) {
  const [state, formAction] = useActionState(
    loginAction,
    initialAuthActionState,
  );

  return (
    <form action={formAction} className="space-y-5">
      <input name="next" type="hidden" value={nextPath || ""} />
      <FormMessage state={state} />
      <div className="space-y-2">
        <label className="text-sm font-medium text-ink-800" htmlFor="email">
          Email
        </label>
        <Input
          autoComplete="email"
          id="email"
          name="email"
          placeholder="alice@example.com"
          type="email"
        />
        {state.fieldErrors?.email ? (
          <p className="text-sm text-rose">{state.fieldErrors.email[0]}</p>
        ) : null}
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-ink-800" htmlFor="password">
          Mot de passe
        </label>
        <Input
          autoComplete="current-password"
          id="password"
          name="password"
          placeholder="Votre mot de passe"
          type="password"
        />
        {state.fieldErrors?.password ? (
          <p className="text-sm text-rose">{state.fieldErrors.password[0]}</p>
        ) : null}
      </div>
      <SubmitButton pendingText="Connexion...">Se connecter</SubmitButton>
      <div className="flex flex-col gap-2 text-sm text-ink-600 sm:flex-row sm:justify-between">
        <Link className="hover:text-ink-950" href="/forgot-password">
          Mot de passe oublie
        </Link>
        <Link className="hover:text-ink-950" href="/register">
          Creer un compte
        </Link>
      </div>
    </form>
  );
}
