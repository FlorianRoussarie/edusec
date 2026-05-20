import { Card } from "@/components/ui/card";

type FaqItemProps = {
  answer: string;
  question: string;
};

export function FaqItem({ answer, question }: FaqItemProps) {
  return (
    <Card className="bg-white/90 shadow-soft">
      <h3 className="text-base font-semibold text-ink-950">{question}</h3>
      <p className="mt-3 text-sm leading-6 text-ink-600">{answer}</p>
    </Card>
  );
}
