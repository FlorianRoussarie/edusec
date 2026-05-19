import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BadgeProps = HTMLAttributes<HTMLSpanElement>;

export function Badge({ className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-full border border-brand/20 bg-brand/10 px-3 py-1 text-sm font-medium text-brand",
        className,
      )}
      {...props}
    />
  );
}
