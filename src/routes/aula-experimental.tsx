import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { TrialForm } from "@/components/site/TrialForm";

const title = "Agende sua aula experimental | ÊXODO FIGHT HOUSE";
const description = "Agende uma aula experimental de Muay Thai ou Boxe na ÊXODO FIGHT HOUSE.";

export const Route = createFileRoute("/aula-experimental")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AulaExperimental,
});

const steps = [
  "Preencha o formulário com a modalidade e o período que prefere.",
  "Nossa equipe entra em contato pelo WhatsApp para combinar o dia.",
  "Venha com roupa de treino e garrafa de água.",
];

function AulaExperimental() {
  return (
    <>
      <PageHeader eyebrow="Aula experimental" title="Seu primeiro round">
        Conheça a academia e a equipe antes de se matricular.
      </PageHeader>
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 md:grid-cols-[1fr_1.3fr]">
        <ol className="space-y-8">
          {steps.map((s, i) => (
            <li key={s} className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-4">
              <span className="font-display text-5xl text-ember">0{i + 1}</span>
              <p className="pt-2 text-lg">{s}</p>
            </li>
          ))}
        </ol>
        <TrialForm />
      </div>
    </>
  );
}
