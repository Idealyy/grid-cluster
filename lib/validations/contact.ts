// lib/validations/contact.ts
import { z } from "zod"

// Schéma de validation partagé entre client et serveur
export const contactFormSchema = z.object({
  nom: z
    .string()
    .min(2, "Le nom doit contenir au moins 2 caractères")
    .max(50, "Le nom ne peut pas dépasser 50 caractères")
    .trim(),
  email: z
    .string()
    .email("L'email n'est pas valide")
    .trim(),
  sujet: z
    .string()
    .min(2, "Le sujet doit contenir au moins 2 caractères")
    .max(100, "Le sujet ne peut pas dépasser 100 caractères")
    .trim(),
  message: z
    .string()
    .min(10, "Le message doit contenir au moins 10 caractères")
    .max(1000, "Le message ne peut pas dépasser 1000 caractères")
    .trim(),
})

export type ContactFormData = z.infer<typeof contactFormSchema>