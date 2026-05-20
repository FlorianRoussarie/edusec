import { cn } from "@/lib/utils";

type MetricCardProps = {
  className?: string;
  label: string;
  value: string;
};

export function MetricCard({ className, label, value }: MetricCardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-white/86 p-4 shadow-soft backdrop-blur",
        className,
      )}
    >
      <p className="text-3xl font-semibold text-ink-950">{value}</p>
      <p className="mt-2 text-sm leading-5 text-ink-600">{label}</p>
    </div>
  );
}
