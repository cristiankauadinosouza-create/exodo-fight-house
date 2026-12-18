import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { TrialCta } from "@/components/site/Cta";
import { modalityDetails } from "@/lib/site-data";

const title = "Modalidades — Muay Thai e Boxe | ÊXODO FIGHT HOUSE";
const description = "Conheça as aulas de Muay Thai e Boxe da ÊXODO FIGHT HOUSE, para iniciantes e avançados.";

export const Route = createFileRoute("/modalidades")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Modalidades,
});

function Modalidades() {
  return (
    <>
      <PageHeader eyebrow="Modalidades" title="Duas artes. Um só foco.">
        Na ÊXODO você treina Muay Thai e Boxe com acompanhamento próximo, em turmas para todos os níveis.
      </PageHeader>
      <div className="mx-auto max-w-6xl space-y-24 px-5 py-24">
        {modalityDetails.map((m, i) => (
          <article key={m.name} className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <img
              src={m.image}
              alt={m.alt}
              width={1152}
              height={1440}
              {...(i === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
              className={`aspect-[4/5] w-full object-cover ${i % 2 === 1 ? "md:order-2" : ""}`}
            />
            <div>
              <p className="eyebrow">{m.tagline}</p>
              <h2 className="mt-4 text-6xl sm:text-7xl">{m.name}</h2>
              <p className="mt-6 text-lg text-muted-foreground">{m.description}</p>
              <ul className="mt-8 space-y-3">
                {m.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <Check className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <TrialCta className="mt-10" label={`Experimentar ${m.name}`} />
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
