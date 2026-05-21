import { z } from "zod";

export const addictionOptions = [
  {
    description: "Cigarettes, tabac a rouler, pauses ou rituels associes.",
    label: "Tabac",
    slug: "tabac",
  },
  {
    description: "Vape, nicotine, gestes repetes ou moments automatiques.",
    label: "Vape",
    slug: "vape",
  },
  {
    description: "Verres, sorties, habitudes sociales ou consommation seul.",
    label: "Alcool",
    slug: "alcool",
  },
  {
    description: "Telephone, reseaux, streaming, jeux video ou navigation.",
    label: "Ecrans",
    slug: "ecrans",
  },
  {
    description: "Paris, casino, grattage ou impulsions d'argent.",
    label: "Jeux d'argent",
    slug: "jeux-argent",
  },
  {
    description: "Grignotage, envies sucrees ou rituels alimentaires.",
    label: "Sucre",
    slug: "sucre",
  },
  {
    description: "Un autre comportement que tu veux suivre sans jugement.",
    label: "Autre",
    slug: "autre",
  },
] as const;

export const goalOptions = [
  {
    description: "Je veux viser une coupure claire et suivre ma serie.",
    label: "Arret total",
    value: "QUIT_TOTAL",
  },
  {
    description: "Je veux diminuer avec des etapes realistes.",
    label: "Reduction progressive",
    value: "REDUCE_PROGRESSIVELY",
  },
  {
    description: "Je veux d'abord observer mes habitudes et declencheurs.",
    label: "Simple suivi",
    value: "TRACK_ONLY",
  },
] as const;

export const difficultMomentOptions = [
  "au reveil",
  "apres un repas",
  "avec le cafe",
  "au travail",
  "le soir",
  "stress ou anxiete",
  "ennui",
  "sorties ou amis",
] as const;

const addictionSlugs = addictionOptions.map((option) => option.slug) as [
  (typeof addictionOptions)[number]["slug"],
  ...(typeof addictionOptions)[number]["slug"][],
];

const goalValues = goalOptions.map((option) => option.value) as [
  (typeof goalOptions)[number]["value"],
  ...(typeof goalOptions)[number]["value"][],
];

export const onboardingSchema = z
  .object({
    addictionSlug: z.enum(addictionSlugs, {
      error: "Choisis une addiction principale.",
    }),
    averageConsumptionPerDay: z.coerce
      .number({
        error: "Renseigne une consommation moyenne.",
      })
      .positive("La consommation doit etre superieure a 0.")
      .max(100000, "Cette valeur semble trop elevee."),
    customAddictionName: z
      .string()
      .trim()
      .max(80, "Le nom doit rester court.")
      .optional(),
    dependencyLevel: z.coerce
      .number({
        error: "Renseigne un niveau de dependance.",
      })
      .int("Choisis un nombre entier.")
      .min(1, "Le niveau minimum est 1.")
      .max(10, "Le niveau maximum est 10."),
    difficultMoments: z
      .array(z.string().trim().min(1))
      .min(1, "Choisis au moins un moment difficile.")
      .max(12, "Garde les moments les plus importants."),
    goal: z.enum(goalValues, {
      error: "Choisis un objectif.",
    }),
    otherDifficultMoment: z
      .string()
      .trim()
      .max(120, "Le moment ajoute doit rester court.")
      .optional(),
    pricePerUnit: z.coerce
      .number({
        error: "Renseigne un prix moyen.",
      })
      .min(0, "Le prix ne peut pas etre negatif.")
      .max(100000, "Cette valeur semble trop elevee."),
    startDate: z
      .string()
      .min(1, "Choisis une date de debut.")
      .refine((value) => !Number.isNaN(new Date(`${value}T00:00:00`).getTime()), {
        message: "La date de debut est invalide.",
      }),
  })
  .superRefine((data, context) => {
    if (data.addictionSlug === "autre" && !data.customAddictionName) {
      context.addIssue({
        code: "custom",
        message: "Precise le nom de l'addiction a suivre.",
        path: ["customAddictionName"],
      });
    }
  })
  .transform((data) => {
    const difficultMoments = [
      ...data.difficultMoments,
      data.otherDifficultMoment,
    ]
      .filter((moment): moment is string => Boolean(moment))
      .map((moment) => moment.trim())
      .filter((moment, index, moments) => moments.indexOf(moment) === index);

    return {
      ...data,
      difficultMoments,
      startDate: new Date(`${data.startDate}T00:00:00`),
    };
  });

export type OnboardingActionState = {
  fieldErrors?: Record<string, string[] | undefined>;
  message?: string;
  status: "idle" | "error" | "success";
};

export const initialOnboardingActionState: OnboardingActionState = {
  status: "idle",
};
