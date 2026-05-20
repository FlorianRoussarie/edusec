"use client";

import Link from "next/link";
import { useActionState } from "react";
import { forgotPasswordAction } from "@/app/(auth)/actions";
import { FormMessage } from "@/components/auth/form-message";
import { SubmitButton } from "@/components/auth/submit-button";
import { Input } from "@/components/ui/input";
import { initialAuthActionState } from "@/lib/auth/action-state";

export function ForgotPasswordForm() {
  const [state, formAction] = useActionState(
    forgotPasswordAction,
    initialAuthActionState,
  );

  return (
    <form action={formAction} className="space-y-5">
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
      <SubmitButton pendingText="Envoi...">Recevoir un lien</SubmitButton>
      <p className="text-center text-sm text-ink-600">
        <Link className="font-medium text-ink-950" href="/login">
          Retour a la connexion
        </Link>
      </p>
    </form>
  );
}
