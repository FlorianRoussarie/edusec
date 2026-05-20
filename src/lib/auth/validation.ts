import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Email invalide."),
  next: z.string().optional(),
  password: z.string().min(1, "Le mot de passe est requis."),
});

export const registerSchema = z
  .object({
    email: z.string().trim().email("Email invalide."),
    name: z
      .string()
      .trim()
      .min(2, "Le nom doit contenir au moins 2 caracteres.")
      .max(120, "Le nom est trop long."),
    password: z
      .string()
      .min(8, "Le mot de passe doit contenir au moins 8 caracteres.")
      .regex(/[A-Z]/, "Ajoute au moins une majuscule.")
      .regex(/[a-z]/, "Ajoute au moins une minuscule.")
      .regex(/[0-9]/, "Ajoute au moins un chiffre."),
    role: z.enum(["USER", "PROFESSIONAL"]).default("USER"),
  })
  .transform((data) => ({
    ...data,
    email: data.email.toLowerCase(),
  }));

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Email invalide.").transform((email) => email.toLowerCase()),
});

export const resetPasswordSchema = z.object({
  password: z
    .string()
    .min(8, "Le mot de passe doit contenir au moins 8 caracteres.")
    .regex(/[A-Z]/, "Ajoute au moins une majuscule.")
    .regex(/[a-z]/, "Ajoute au moins une minuscule.")
    .regex(/[0-9]/, "Ajoute au moins un chiffre."),
  token: z.string().min(32, "Le jeton est invalide."),
});
