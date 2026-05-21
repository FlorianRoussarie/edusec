"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { declareCravingAction } from "@/app/(private)/dashboard/envies/nouvelle/actions";
import { FormMessage } from "@/components/auth/form-message";
import { SubmitButton } from "@/components/auth/submit-button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { buttonStyles } from "@/components/ui/button";
import {
  cravingResultOptions,
  emotionOptions,
  initialCravingActionState,
  locationOptions,
  type CravingFormResult,
} from "@/lib/cravings/validation";

type CravingFormProps = {
  defaultResult?: CravingFormResult;
};

export function CravingForm({ defaultResult = "RESISTED" }: CravingFormProps) {
  const [state, formAction] = useActionState(
    declareCravingAction,
    initialCravingActionState,
  );
  const [selectedResult, setSelectedResult] =
    useState<CravingFormResult>(defaultResult);

  const asksForHelp = selectedResult === "ASK_HELP";

  return (
    <form action={formAction} className="space-y-8">
      <FormMessage state={state} />

      <Card className="p-5 shadow-soft">
        <SectionTitle
          eyebrow="Intensite"
          title="A quel point l'envie est forte ?"
        />
        <div className="mt-5 grid grid-cols-5 gap-2 sm:grid-cols-10">
          {Array.from({ length: 10 }, (_, index) => index + 1).map((level) => (
            <label
              className="cursor-pointer rounded-lg border border-border bg-white p-3 text-center text-sm font-semibold text-ink-700 transition hover:border-brand/40 has-[:checked]:border-ink-950 has-[:checked]:bg-ink-950 has-[:checked]:text-white"
              key={level}
            >
              <input
                className="sr-only"
                defaultChecked={level === 5}
                name="intensity"
                type="radio"
                value={level}
              />
              {level}
            </label>
          ))}
        </div>
        <FieldError errors={state.fieldErrors?.intensity} />
      </Card>

      <Card className="p-5 shadow-soft">
        <SectionTitle
          eyebrow="Contexte"
          title="Qu'est-ce qui accompagne cette envie ?"
        />
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <ChoiceGroup
            errors={state.fieldErrors?.emotion}
            label="Emotion"
            name="emotion"
            options={emotionOptions}
          />
          <ChoiceGroup
            errors={state.fieldErrors?.location}
            label="Lieu"
            name="location"
            options={locationOptions}
          />
        </div>
      </Card>

      <Card className="p-5 shadow-soft">
        <SectionTitle
          eyebrow="Resultat"
          title="Que s'est-il passe dans ce moment ?"
        />
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {cravingResultOptions.map((option) => (
            <label
              className="block cursor-pointer rounded-lg border border-border bg-white p-4 shadow-soft transition hover:-translate-y-0.5 hover:border-brand/35 has-[:checked]:border-brand has-[:checked]:bg-brand/10"
              key={option.value}
            >
              <input
                className="sr-only"
                defaultChecked={option.value === defaultResult}
                name="result"
                onChange={() => setSelectedResult(option.value)}
                type="radio"
                value={option.value}
              />
              <span className="font-semibold text-ink-950">
                {option.label}
              </span>
              <span className="mt-2 block text-sm leading-6 text-ink-600">
                {option.description}
              </span>
            </label>
          ))}
        </div>
        <FieldError errors={state.fieldErrors?.result} />
      </Card>

      <Card className="p-5 shadow-soft">
        <SectionTitle
          eyebrow="Note"
          title="Ajoute une note si tu veux garder le contexte."
        />
        <Textarea
          className="mt-5"
          name="note"
          placeholder="Exemple : envie apres le cafe, fatigue, besoin de parler..."
          rows={5}
        />
        <FieldError errors={state.fieldErrors?.note} />
      </Card>

      {asksForHelp ? <HelpOptions /> : null}

      <Card className="grid gap-5 bg-white/92 p-5 shadow-panel lg:grid-cols-[1fr_0.8fr] lg:items-center">
        <div>
          <p className="text-lg font-semibold text-ink-950">
            Enregistrer ce moment
          </p>
          <p className="mt-2 text-sm leading-6 text-ink-600">
            Tes statistiques et ton dashboard seront mis a jour juste apres la
            validation.
          </p>
        </div>
        <div className="space-y-3">
          <label className="flex items-center gap-3 text-sm font-medium text-ink-700">
            <input
              className="h-4 w-4 accent-brand"
              defaultChecked
              name="redirectTo"
              type="radio"
              value="dashboard"
            />
            Revenir au dashboard apres validation
          </label>
          <label className="flex items-center gap-3 text-sm font-medium text-ink-700">
            <input
              className="h-4 w-4 accent-brand"
              name="redirectTo"
              type="radio"
              value="stay"
            />
            Rester sur cette page
          </label>
          <SubmitButton pendingText="Enregistrement...">
            Valider la declaration
          </SubmitButton>
        </div>
      </Card>
    </form>
  );
}

type SectionTitleProps = {
  eyebrow: string;
  title: string;
};

function SectionTitle({ eyebrow, title }: SectionTitleProps) {
  return (
    <div className="space-y-2">
      <Badge>{eyebrow}</Badge>
      <h2 className="text-2xl font-semibold text-ink-950">{title}</h2>
    </div>
  );
}

type ChoiceGroupProps<T extends string> = {
  errors?: string[];
  label: string;
  name: string;
  options: readonly T[];
};

function ChoiceGroup<T extends string>({
  errors,
  label,
  name,
  options,
}: ChoiceGroupProps<T>) {
  return (
    <div>
      <p className="text-sm font-medium text-ink-800">{label}</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {options.map((option, index) => (
          <label
            className="cursor-pointer rounded-lg border border-border bg-white px-3 py-2 text-sm font-medium text-ink-700 transition hover:border-brand/40 has-[:checked]:border-brand has-[:checked]:bg-brand/10 has-[:checked]:text-ink-950"
            key={option}
          >
            <input
              className="sr-only"
              defaultChecked={index === 0}
              name={name}
              type="radio"
              value={option}
            />
            {formatChoiceLabel(option)}
          </label>
        ))}
      </div>
      <FieldError errors={errors} />
    </div>
  );
}

function formatChoiceLabel(option: string) {
  const labels: Record<string, string> = {
    colere: "colère",
    ecole: "école",
    exterieur: "extérieur",
    soiree: "soirée",
  };

  return labels[option] || option;
}

function HelpOptions() {
  return (
    <Card className="grid gap-5 border-brand/30 bg-brand/10 p-5 shadow-soft lg:grid-cols-[1fr_0.95fr]">
      <div className="space-y-4">
        <SectionTitle
          eyebrow="Aide immediate"
          title="Tu peux demander du soutien maintenant."
        />
        <label className="flex items-start gap-3 rounded-lg border border-brand/20 bg-white/80 p-4 text-sm leading-6 text-ink-700">
          <input
            className="mt-1 h-4 w-4 accent-brand"
            name="postToCommunity"
            type="checkbox"
          />
          Publier un post de demande d&apos;aide dans la communaute
        </label>
        <Link
          className={buttonStyles({ variant: "secondary" })}
          href="/dashboard/conseils-rapides"
        >
          Ouvrir les conseils rapides
        </Link>
      </div>

      <div className="rounded-lg bg-white/90 p-5">
        <p className="text-base font-semibold text-ink-950">
          Exercice de respiration
        </p>
        <ol className="mt-4 space-y-3 text-sm leading-6 text-ink-700">
          <li>1. Inspire doucement pendant 4 secondes.</li>
          <li>2. Garde l&apos;air 2 secondes, sans forcer.</li>
          <li>3. Expire lentement pendant 6 secondes.</li>
          <li>4. Repete 5 fois avant de prendre une decision.</li>
        </ol>
        <p className="mt-4 text-sm leading-6 text-ink-600">
          L&apos;objectif n&apos;est pas d&apos;etre parfait, seulement de laisser passer la
          vague quelques minutes.
        </p>
      </div>
    </Card>
  );
}

function FieldError({ errors }: { errors?: string[] }) {
  if (!errors?.length) {
    return null;
  }

  return <p className="mt-2 text-sm text-rose">{errors[0]}</p>;
}
