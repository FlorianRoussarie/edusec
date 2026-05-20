import { Card } from "@/components/ui/card";

type AuthShellProps = {
  children: React.ReactNode;
  description: string;
  title: string;
};

export function AuthShell({ children, description, title }: AuthShellProps) {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-16">
      <Card className="w-full max-w-md bg-white/92 p-6 shadow-panel">
        <div className="mb-7 space-y-2 text-center">
          <h1 className="text-3xl font-semibold text-ink-950">{title}</h1>
          <p className="text-sm leading-6 text-ink-600">{description}</p>
        </div>
        {children}
      </Card>
    </main>
  );
}
