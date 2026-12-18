import { z } from "zod";
import { MODALITIES, PERIODS } from "./site-data-constants";

export const trialRequestSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome").max(100),
  phone: z
    .string()
    .trim()
    .max(30)
    .refine((v) => v.replace(/\D/g, "").length >= 10, "Informe um WhatsApp com DDD"),
  email: z.union([z.literal(""), z.string().trim().email("E-mail inválido").max(255)]),
  modality: z.enum(MODALITIES, { message: "Escolha a modalidade" }),
  preferredPeriod: z.enum(PERIODS, { message: "Escolha o período" }),
  message: z.string().trim().max(1000),
  trap: z.string().max(200),
});

export type TrialRequestInput = z.infer<typeof trialRequestSchema>;
