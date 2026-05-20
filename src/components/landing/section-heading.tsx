import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  align?: "left" | "center";
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({
  align = "left",
  description,
  eyebrow,
  title,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "space-y-4",
        align === "center" && "mx-auto max-w-3xl text-center",
      )}
    >
      <Badge className={align === "center" ? "mx-auto" : undefined}>
        {eyebrow}
      </Badge>
      <h2 className="text-3xl font-semibold leading-tight text-ink-950 sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-8 text-ink-700 sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
