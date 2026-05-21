"use client";

import { useActionState } from "react";
import { completeOnboardingAction } from "@/app/(private)/onboarding/actions";
import { FormMessage } from "@/components/auth/form-message";
import { SubmitButton } from "@/components/auth/submit-button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  addictionOptions,
  difficultMomentOptions,
  goalOptions,
  initialOnboardingActionState,
} from "@/lib/onboarding/validation";

type OnboardingFormProps = {
  name: string;
};

export function OnboardingForm({ name }: OnboardingFormProps) {
  const [state, formAction] = useActionState(
    completeOnboardingAction,
    initialOnboardingActionState,
  );

  return (
    <form action={formAction} className="space-y-8">
      <FormMessage state={state} />

      <section className="space-y-4">
        <StepTitle
          eyebrow="Etape 1"
          title={`Bienvenue ${name}, on commence par ton parcours principal.`}
        />
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {addictionOptions.map((option) => (
            <label
              className="group block cursor-pointer rounded-lg border border-border bg-white/92 p-4 shadow-soft transition hover:-translate-y-0.5 hover:border-brand/35 hover:shadow-panel has-[:checked]:border-brand has-[:checked]:bg-brand/10"
              key={option.slug}
            >
              <input
                className="peer sr-only"
                defaultChecked={option.slug === "tabac"}
                name="addictionSlug"
                type="radio"
                value={option.slug}
              />
              <span className="text-base font-semibold text-ink-950">
                {option.label}
              </span>
              <span className="mt-2 block text-sm leading-6 text-ink-600">
                {option.description}
              </span>
            </label>
          ))}
        </div>
        <FieldError errors={state.fieldErrors?.addictionSlug} />
        <div className="max-w-xl space-y-2">
          <label
            className="text-sm font-medium text-ink-800"
            htmlFor="customAddictionName"
          >
            Si tu choisis autre, precise le parcours
          </label>
          <Input
            id="customAddictionName"
            name="customAddictionName"
            placeholder="Exemple : achats compulsifs"
          />
          <FieldError errors={state.fieldErrors?.customAddictionName} />
        </div>
      </section>

      <section className="space-y-4">
        <StepTitle
          eyebrow="Etape 2"
          title="Choisis l'objectif qui correspond a ton rythme actuel."
        />
        <div className="grid gap-3 md:grid-cols-3">
          {goalOptions.map((option) => (
            <label
              className="block cursor-pointer rounded-lg border border-border bg-white/92 p-4 shadow-soft transition hover:-translate-y-0.5 hover:border-brand/35 hover:shadow-panel has-[:checked]:border-ink-950 has-[:checked]:bg-ink-950 has-[:checked]:text-white"
              key={option.value}
            >
              <input
                className="peer sr-only"
                defaultChecked={option.value === "QUIT_TOTAL"}
                name="goal"
                type="radio"
                value={option.value}
              />
              <span className="text-base font-semibold">{option.label}</span>
              <span className="mt-2 block text-sm leading-6 text-ink-600 peer-checked:text-white/70">
                {option.description}
              </span>
            </label>
          ))}
        </div>
        <FieldError errors={state.fieldErrors?.goal} />
      </section>

      <section className="space-y-4">
        <StepTitle
          eyebrow="Etape 3"
          title="Pose les premiers reperes. Ils pourront evoluer ensuite."
        />
        <div className="grid gap-4 md:grid-cols-2">
          <FormField
            error={state.fieldErrors?.averageConsumptionPerDay}
            hint="Exemple : 12 cigarettes, 3 verres, 5 heures."
            id="averageConsumptionPerDay"
            label="Consommation moyenne par jour"
          >
            <Input
              id="averageConsumptionPerDay"
              min="0"
              name="averageConsumptionPerDay"
              placeholder="12"
              step="0.01"
              type="number"
            />
          </FormField>
          <FormField
            error={state.fieldErrors?.pricePerUnit}
            hint="Mets 0 si ce n'est pas pertinent pour ton parcours."
            id="pricePerUnit"
            label="Prix moyen par unite"
          >
            <Input
              id="pricePerUnit"
              min="0"
              name="pricePerUnit"
              placeholder="0.60"
              step="0.01"
              type="number"
            />
          </FormField>
          <FormField
            error={state.fieldErrors?.startDate}
            hint="La date sert a calculer ta serie et tes premiers objectifs."
            id="startDate"
            label="Date de debut d'arret ou de suivi"
          >
            <Input id="startDate" name="startDate" type="date" />
          </FormField>
          <FormField
            error={state.fieldErrors?.dependencyLevel}
            hint="1 = faible, 10 = tres fort. Il n'y a pas de bonne reponse."
            id="dependencyLevel"
            label="Niveau de dependance ressenti"
          >
            <Input
              id="dependencyLevel"
              max="10"
              min="1"
              name="dependencyLevel"
              placeholder="7"
              type="number"
            />
          </FormField>
        </div>
      </section>

      <section className="space-y-4">
        <StepTitle
          eyebrow="Etape 4"
          title="Repere les moments ou tu veux le plus de soutien."
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {difficultMomentOptions.map((moment) => (
            <label
              className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-white/92 p-3 text-sm font-medium text-ink-700 shadow-soft transition hover:border-brand/35 has-[:checked]:border-brand has-[:checked]:bg-brand/10 has-[:checked]:text-ink-950"
              key={moment}
            >
              <input
                className="h-4 w-4 accent-brand"
                name="difficultMoments"
                type="checkbox"
                value={moment}
              />
              {moment}
            </label>
          ))}
        </div>
        <FieldError errors={state.fieldErrors?.difficultMoments} />
        <div className="space-y-2">
          <label
            className="text-sm font-medium text-ink-800"
            htmlFor="otherDifficultMoment"
          >
            Ajouter un autre moment difficile
          </label>
          <Textarea
            id="otherDifficultMoment"
            name="otherDifficultMoment"
            placeholder="Exemple : trajet du retour, pause de 16h, solitude..."
            rows={3}
          />
          <FieldError errors={state.fieldErrors?.otherDifficultMoment} />
        </div>
      </section>

      <Card className="flex flex-col gap-4 bg-ink-950 p-5 text-white shadow-panel md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-base font-semibold">Premiers objectifs automatiques</p>
          <p className="mt-1 text-sm leading-6 text-white/70">
            AddictLess creera tes trois premiers objectifs pour commencer sans
            page blanche.
          </p>
        </div>
        <SubmitButton
          className="md:w-auto"
          pendingText="Configuration..."
          variant="light"
        >
          Terminer l&apos;onboarding
        </SubmitButton>
      </Card>
    </form>
  );
}

type StepTitleProps = {
  eyebrow: string;
  title: string;
};

function StepTitle({ eyebrow, title }: StepTitleProps) {
  return (
    <div className="space-y-2">
      <Badge>{eyebrow}</Badge>
      <h2 className="text-2xl font-semibold text-ink-950">{title}</h2>
    </div>
  );
}

type FormFieldProps = {
  children: React.ReactNode;
  error?: string[];
  hint: string;
  id: string;
  label: string;
};

function FormField({ children, error, hint, id, label }: FormFieldProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-ink-800" htmlFor={id}>
        {label}
      </label>
      {children}
      <p className="text-xs leading-5 text-ink-600">{hint}</p>
      <FieldError errors={error} />
    </div>
  );
}

function FieldError({ errors }: { errors?: string[] }) {
  if (!errors?.length) {
    return null;
  }

  return <p className="text-sm text-rose">{errors[0]}</p>;
}
