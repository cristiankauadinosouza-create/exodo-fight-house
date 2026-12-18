import { describe, expect, it } from "vitest";
import { trialRequestSchema } from "@/lib/trial-schema";

const base = {
  name: "Ana Souza",
  phone: "(11) 91234-5678",
  email: "",
  modality: "Muay Thai",
  preferredPeriod: "Noite",
  message: "",
  trap: "",
};

describe("pedido de aula experimental", () => {
  it("aceita Muay Thai e Boxe", () => {
    expect(trialRequestSchema.safeParse(base).success).toBe(true);
    expect(trialRequestSchema.safeParse({ ...base, modality: "Boxe" }).success).toBe(true);
  });

  it("recusa modalidades que a academia não oferece", () => {
    expect(trialRequestSchema.safeParse({ ...base, modality: "Jiu-Jitsu" }).success).toBe(false);
    expect(trialRequestSchema.safeParse({ ...base, modality: "MMA" }).success).toBe(false);
  });

  it("exige WhatsApp com DDD", () => {
    expect(trialRequestSchema.safeParse({ ...base, phone: "1234" }).success).toBe(false);
  });
});
