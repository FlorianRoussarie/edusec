import { Card } from "@/components/ui/card";

type DashboardSectionProps = {
  children: React.ReactNode;
  description?: string;
  empty?: React.ReactNode;
  id?: string;
  isEmpty?: boolean;
  title: string;
};

export function DashboardSection({
  children,
  description,
  empty,
  id,
  isEmpty,
  title,
}: DashboardSectionProps) {
  return (
    <Card className="p-5 shadow-soft" id={id}>
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-ink-950">{title}</h2>
        {description ? (
          <p className="mt-1 text-sm leading-6 text-ink-600">{description}</p>
        ) : null}
      </div>
      {isEmpty ? empty : children}
    </Card>
  );
}

export function DashboardEmptyState({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
}) {
  return (
    <div className="rounded-lg border border-dashed border-border bg-mist/60 p-5">
      <p className="font-medium text-ink-950">{title}</p>
      <p className="mt-2 text-sm leading-6 text-ink-600">{children}</p>
    </div>
  );
}
