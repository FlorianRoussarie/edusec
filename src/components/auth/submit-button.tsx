"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";

type SubmitButtonProps = {
  children: React.ReactNode;
  className?: string;
  pendingText: string;
  variant?: "ghost" | "light" | "primary" | "secondary";
};

export function SubmitButton({
  children,
  className,
  pendingText,
  variant = "primary",
}: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <Button
      className={className ? `w-full ${className}` : "w-full"}
      disabled={pending}
      type="submit"
      variant={variant}
    >
      {pending ? pendingText : children}
    </Button>
  );
}
