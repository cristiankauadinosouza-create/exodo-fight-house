import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { trialRequestSchema } from "./trial-schema";

export const requestTrialClass = createServerFn({ method: "POST" })
  .inputValidator((d) => trialRequestSchema.parse(d))
  .handler(async ({ data }) => {
    const { name, phone, email, modality, preferredPeriod, message, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("trial_class_requests").insert({
      id,
      name,
      phone,
      email: email === "" ? null : email,
      modality,
      preferred_period: preferredPeriod,
      message: message === "" ? null : message,
    });
    if (error) {
      console.error("trial request insert failed", error.message);
      return { ok: false as const };
    }
    if (trap !== "") return { ok: true as const }; // robô: guardado, sem e-mail

    const text = [
      `Nome: ${name}`,
      `WhatsApp: ${phone}`,
      `E-mail: ${email === "" ? "não informado" : email}`,
      `Modalidade: ${modality}`,
      `Período preferido: ${preferredPeriod}`,
      "",
      message === "" ? "(sem mensagem)" : message,
    ].join("\n");
    const result = await notifyOwner(
      {
        subject: "Novo pedido de aula experimental",
        text,
        ...(email === "" ? {} : { replyTo: email }),
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `trial-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
