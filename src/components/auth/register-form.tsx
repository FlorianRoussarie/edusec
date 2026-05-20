"use client";

import Link from "next/link";
import { useActionState } from "react";
import { registerAction } from "@/app/(auth)/actions";
import { FormMessage } from "@/components/auth/form-message";
import { SubmitButton } from "@/components/auth/submit-button";
import { Input } from "@/components/ui/input";
import { initialAuthActionState } from "@/lib/auth/action-state";

export function RegisterForm() {
  const [state, formAction] = useActionState(
    registerAction,
    initialAuthActionState,
  );

  return (
    <form action={formAction} className="space-y-5">
      <FormMessage state={state} />
      <div className="space-y-2">
        <label className="text-sm font-medium text-ink-800" htmlFor="name">
          Nom
        </label>
        <Input
          autoComplete="name"
          id="name"
          name="name"
          placeholder="Alice Martin"
        />
        {state.fieldErrors?.name ? (
          <p className="text-sm text-rose">{state.fieldErrors.name[0]}</p>
        ) : null}
      </div>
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
          autoComplete="new-password"
          id="password"
          name="password"
          placeholder="Minimum 8 caracteres"
          type="password"
        />
        {state.fieldErrors?.password ? (
          <p className="text-sm text-rose">{state.fieldErrors.password[0]}</p>
        ) : null}
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-ink-800" htmlFor="role">
          Type de compte
        </label>
        <select
          className="h-11 w-full rounded-md border border-border bg-white px-3 text-sm text-ink-950 outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10"
          defaultValue="USER"
          id="role"
          name="role"
        >
          <option value="USER">Utilisateur</option>
          <option value="PROFESSIONAL">Professionnel</option>
        </select>
        {state.fieldErrors?.role ? (
          <p className="text-sm text-rose">{state.fieldErrors.role[0]}</p>
        ) : null}
      </div>
      <SubmitButton pendingText="Creation...">Creer mon compte</SubmitButton>
      <p className="text-center text-sm text-ink-600">
        Deja inscrit ?{" "}
        <Link className="font-medium text-ink-950" href="/login">
          Se connecter
        </Link>
      </p>
    </form>
  );
}
