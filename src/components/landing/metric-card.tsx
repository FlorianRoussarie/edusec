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
        "min-h-[7rem] rounded-lg border border-white/80 bg-white/95 p-4 shadow-soft",
        className,
      )}
    >
      <p className="break-words text-2xl font-semibold leading-none text-ink-950 sm:text-3xl">
        {value}
      </p>
      <p className="mt-2 text-sm leading-5 text-ink-600">{label}</p>
    </div>
  );
}
