import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type FeatureCardProps = {
  detail: string;
  title: string;
};

export function FeatureCard({ detail, title }: FeatureCardProps) {
  return (
    <Card className="group min-h-64 bg-white/90 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-panel">
      <CardHeader>
        <div className="mb-4 h-2 w-12 rounded-full bg-gradient-to-r from-brand via-sky to-sun transition group-hover:w-20" />
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p>{detail}</p>
      </CardContent>
    </Card>
  );
}
