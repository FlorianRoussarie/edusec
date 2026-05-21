import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type QuickAction = {
  description: string;
  href: string;
  label: string;
  primary?: boolean;
};

type QuickActionGridProps = {
  actions: QuickAction[];
};

export function QuickActionGrid({ actions }: QuickActionGridProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {actions.map((action) => (
        <Link
          className={cn(
            "group rounded-lg border border-border bg-white/92 p-4 shadow-soft transition hover:-translate-y-0.5 hover:border-brand/35 hover:shadow-panel",
            action.primary && "border-ink-950 bg-ink-950 text-white",
          )}
          href={action.href}
          key={action.label}
          style={action.primary ? { backgroundColor: "#141A25" } : undefined}
        >
          <span className="block text-base font-semibold">{action.label}</span>
          <span
            className={cn(
              "mt-2 block text-sm leading-6 text-ink-600",
              action.primary && "text-white/70",
            )}
          >
            {action.description}
          </span>
          <span
            className={buttonStyles({
              className: "mt-4 w-full",
              size: "sm",
              variant: action.primary ? "light" : "secondary",
            })}
          >
            Ouvrir
          </span>
        </Link>
      ))}
    </div>
  );
}
