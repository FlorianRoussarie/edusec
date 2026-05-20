import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type PricingCardProps = {
  cta: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  name: string;
  price: string;
  tag: string;
};

export function PricingCard({
  cta,
  description,
  features,
  highlighted,
  name,
  price,
  tag,
}: PricingCardProps) {
  return (
    <Card
      className={cn(
        "flex h-full flex-col p-6 shadow-soft",
        highlighted
          ? "border-ink-950 bg-ink-950 text-white shadow-panel"
          : "bg-white/92",
      )}
      style={
        highlighted ? { backgroundColor: "#141A25", color: "#fff" } : undefined
      }
    >
      <CardHeader>
        <Badge
          className={
            highlighted ? "border-white/15 bg-white/10 text-white" : undefined
          }
        >
          {tag}
        </Badge>
        <CardTitle
          className={cn("mt-5 text-2xl", highlighted && "text-white")}
        >
          {name}
        </CardTitle>
      </CardHeader>
      <CardContent
        className={cn("flex flex-1 flex-col", highlighted && "text-white/70")}
      >
        <p className={cn("text-sm leading-6", highlighted && "text-white/70")}>
          {description}
        </p>
        <p
          className={cn(
            "mt-6 text-4xl font-semibold text-ink-950",
            highlighted && "text-white",
          )}
        >
          {price}
          <span
            className={cn(
              "text-base font-medium text-ink-600",
              highlighted && "text-white/50",
            )}
          >
            {" "}
            /mois
          </span>
        </p>
        <ul className="mt-6 flex-1 space-y-3">
          {features.map((feature) => (
            <li className="flex gap-3" key={feature}>
              <span className="mt-2 h-2 w-2 rounded-full bg-sun" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <Link
          className={buttonStyles({
            className: "mt-8 w-full",
            variant: highlighted ? "light" : "primary",
          })}
          href="/register"
        >
          {cta}
        </Link>
      </CardContent>
    </Card>
  );
}
