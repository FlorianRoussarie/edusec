import { z } from "zod";

export const emotionOptions = [
  "stress",
  "tristesse",
  "ennui",
  "colere",
  "fatigue",
  "habitude",
  "pression sociale",
  "autre",
] as const;

export const locationOptions = [
  "maison",
  "travail",
  "ecole",
  "soiree",
  "exterieur",
  "autre",
] as const;

export const cravingResultOptions = [
  {
    description: "Tu as traverse l'envie sans consommer.",
    label: "J'ai résisté",
    value: "RESISTED",
  },
  {
    description: "Tu notes une consommation sans te juger.",
    label: "J'ai consommé",
    value: "CONSUMED",
  },
  {
    description: "Tu veux recevoir un soutien maintenant.",
    label: "Je demande de l'aide",
    value: "ASK_HELP",
  },
] as const;

export const cravingSchema = z.object({
  emotion: z.enum(emotionOptions, {
    error: "Choisis une emotion.",
  }),
  intensity: z.coerce
    .number({
      error: "Choisis une intensite.",
    })
    .int("L'intensite doit etre un nombre entier.")
    .min(1, "L'intensite minimum est 1.")
    .max(10, "L'intensite maximum est 10."),
  location: z.enum(locationOptions, {
    error: "Choisis un lieu.",
  }),
  note: z
    .string()
    .trim()
    .max(1200, "La note doit rester concise.")
    .optional(),
  postToCommunity: z.boolean().default(false),
  redirectTo: z.enum(["dashboard", "stay"]).default("dashboard"),
  result: z.enum(["RESISTED", "CONSUMED", "ASK_HELP"], {
    error: "Choisis le resultat.",
  }),
});

export type CravingFormResult = (typeof cravingResultOptions)[number]["value"];

export type CravingActionState = {
  fieldErrors?: Record<string, string[] | undefined>;
  message?: string;
  status: "idle" | "error" | "success";
};

export const initialCravingActionState: CravingActionState = {
  status: "idle",
};
