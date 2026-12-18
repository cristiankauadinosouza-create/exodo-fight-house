import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { requestTrialClass } from "@/lib/trial.functions";
import { trialRequestSchema } from "@/lib/trial-schema";
import { MODALITIES, PERIODS } from "@/lib/site-data-constants";
import { ctaClass } from "./Cta";

const selectClass =
  "h-11 w-full border border-input bg-background px-3 text-base text-foreground focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring";
const fieldClass = "h-11 rounded-none text-base md:text-base";

export function TrialForm() {
  const send = useServerFn(requestTrialClass);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (res) => {
      if (res.ok) setDone(true);
      else toast.error("Não foi possível enviar seu pedido. Tente novamente.");
    },
    onError: () => toast.error("Não foi possível enviar seu pedido. Tente novamente."),
  });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (mutation.isPending) return;
    const fd = new FormData(e.currentTarget);
    const read = (k: string) => {
      const v = fd.get(k);
      return typeof v === "string" ? v : "";
    };
    const parsed = trialRequestSchema.safeParse({
      name: read("name"),
      phone: read("phone"),
      email: read("email"),
      modality: read("modality"),
      preferredPeriod: read("preferredPeriod"),
      message: read("message"),
      trap: read("website"),
    });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "");
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  }

  if (done) {
    return (
      <div role="status" className="border border-primary/50 bg-card p-8">
        <CheckCircle2 className="size-10 text-primary" aria-hidden />
        <h2 className="mt-4 text-4xl">Pedido recebido</h2>
        <p className="mt-3 text-muted-foreground">
          Recebemos seu pedido de aula experimental. A equipe da ÊXODO vai entrar em contato pelo WhatsApp informado.
        </p>
      </div>
    );
  }

  const err = (k: string) =>
    errors[k] ? (
      <p className="mt-1 text-sm text-destructive" role="alert">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 border border-border bg-card p-6 sm:p-8">
      <div>
        <Label htmlFor="name">Nome completo</Label>
        <Input id="name" name="name" autoComplete="name" maxLength={100} className={`mt-2 ${fieldClass}`} />
        {err("name")}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="phone">WhatsApp</Label>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="(00) 00000-0000" maxLength={30} className={`mt-2 ${fieldClass}`} />
          {err("phone")}
        </div>
        <div>
          <Label htmlFor="email">E-mail (opcional)</Label>
          <Input id="email" name="email" type="email" autoComplete="email" maxLength={255} className={`mt-2 ${fieldClass}`} />
          {err("email")}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="modality">Modalidade</Label>
          <select id="modality" name="modality" defaultValue="" className={`mt-2 ${selectClass}`}>
            <option value="" disabled>Escolha</option>
            {MODALITIES.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          {err("modality")}
        </div>
        <div>
          <Label htmlFor="preferredPeriod">Período preferido</Label>
          <select id="preferredPeriod" name="preferredPeriod" defaultValue="" className={`mt-2 ${selectClass}`}>
            <option value="" disabled>Escolha</option>
            {PERIODS.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          {err("preferredPeriod")}
        </div>
      </div>
      <div>
        <Label htmlFor="message">Mensagem (opcional)</Label>
        <Textarea id="message" name="message" rows={4} maxLength={1000} placeholder="Já treinou antes? Conte um pouco sobre você." className="mt-2 rounded-none text-base md:text-base" />
        {err("message")}
      </div>
      <div className="hidden" aria-hidden>
        <label htmlFor="website">Não preencha</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" disabled={mutation.isPending} className={`${ctaClass} w-full`}>
        {mutation.isPending ? "Enviando..." : "Enviar pedido"}
      </button>
    </form>
  );
}
