import type { AuthActionState } from "@/lib/auth/action-state";

type FormMessageProps = {
  state: AuthActionState;
};

export function FormMessage({ state }: FormMessageProps) {
  if (!state.message || state.status === "idle") {
    return null;
  }

  const className =
    state.status === "success"
      ? "border-brand/20 bg-brand/10 text-brand"
      : "border-rose/20 bg-rose/10 text-rose";

  return (
    <p className={`rounded-md border px-3 py-2 text-sm ${className}`}>
      {state.message}
    </p>
  );
}
