"use client";

import { useActionState } from "react";
import { resetPasswordAction } from "@/app/(auth)/actions";
import { FormMessage } from "@/components/auth/form-message";
import { SubmitButton } from "@/components/auth/submit-button";
import { Input } from "@/components/ui/input";
import { initialAuthActionState } from "@/lib/auth/action-state";

type ResetPasswordFormProps = {
  token: string;
};

export function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const [state, formAction] = useActionState(
    resetPasswordAction,
    initialAuthActionState,
  );

  return (
    <form action={formAction} className="space-y-5">
      <input name="token" type="hidden" value={token} />
      <FormMessage state={state} />
      <div className="space-y-2">
        <label className="text-sm font-medium text-ink-800" htmlFor="password">
          Nouveau mot de passe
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
      <SubmitButton pendingText="Mise a jour...">
        Modifier le mot de passe
      </SubmitButton>
    </form>
  );
}
