import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type DashboardStatCardProps = {
  description?: string;
  label: string;
  tone?: "dark" | "light";
  value: string;
};

export function DashboardStatCard({
  description,
  label,
  tone = "light",
  value,
}: DashboardStatCardProps) {
  return (
    <Card
      className={cn(
        "min-h-36 p-5 shadow-soft",
        tone === "dark" && "border-ink-950 bg-ink-950 text-white shadow-panel",
      )}
      style={tone === "dark" ? { backgroundColor: "#141A25" } : undefined}
    >
      <p
        className={cn(
          "text-sm font-medium text-ink-600",
          tone === "dark" && "text-white/65",
        )}
      >
        {label}
      </p>
      <p
        className={cn(
          "mt-4 break-words text-3xl font-semibold leading-none text-ink-950",
          tone === "dark" && "text-white",
        )}
      >
        {value}
      </p>
      {description ? (
        <p
          className={cn(
            "mt-3 text-sm leading-6 text-ink-600",
            tone === "dark" && "text-white/70",
          )}
        >
          {description}
        </p>
      ) : null}
    </Card>
  );
}
