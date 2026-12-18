import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { TrialCta } from "@/components/site/Cta";
import { schedule } from "@/lib/site-data";

const title = "Horários das aulas | ÊXODO FIGHT HOUSE";
const description = "Grade de horários das aulas de Muay Thai e Boxe da ÊXODO FIGHT HOUSE.";

export const Route = createFileRoute("/horarios")({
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
  component: Horarios,
});

function Horarios() {
  return (
    <>
      <PageHeader eyebrow="Horários" title="Grade de aulas">
        Encontre o horário que cabe na sua rotina.
      </PageHeader>
      <div className="mx-auto max-w-4xl space-y-16 px-5 py-24">
        {schedule.map((block) => (
          <section key={block.day}>
            <h2 className="text-4xl sm:text-5xl">{block.day}</h2>
            <ul className="mt-6 divide-y divide-border border-y border-border">
              {block.classes.map((c) => (
                <li key={`${c.time}-${c.modality}`} className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-baseline gap-4 py-5 sm:grid-cols-[7rem_minmax(0,1fr)_auto]">
                  <span className="font-display text-3xl text-primary">{c.time}</span>
                  <span className="font-display text-2xl uppercase">{c.modality}</span>
                  <span className="col-start-2 text-sm uppercase tracking-widest text-muted-foreground sm:col-start-3">
                    {c.level}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <div className="text-center">
          <TrialCta />
        </div>
      </div>
    </>
  );
}
