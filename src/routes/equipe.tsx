import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { TrialCta } from "@/components/site/Cta";
import { team } from "@/lib/site-data";

const title = "Equipe | ÊXODO FIGHT HOUSE";
const description = "Conheça o professor Angelo Alves e a equipe da ÊXODO FIGHT HOUSE.";

export const Route = createFileRoute("/equipe")({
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
  component: Equipe,
});

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p.charAt(0))
    .slice(0, 2)
    .join("");
}

function Equipe() {
  return (
    <>
      <PageHeader eyebrow="Equipe" title="Quem está no seu corner">
        Ensino com técnica, respeito e atenção a cada aluno.
      </PageHeader>
      <div className="mx-auto max-w-6xl px-5 py-24">
        <ul className="grid max-w-2xl gap-6">
          {team.map((t) => (
            <li key={t.name} className="border border-border bg-card p-8">
              <div className="grid size-24 place-items-center border border-primary/60 font-display text-5xl text-ember" aria-hidden>
                {initials(t.name)}
              </div>
              <p className="eyebrow mt-8">{t.role} · {t.modalities}</p>
              <h2 className="mt-3 text-5xl">{t.name}</h2>
              <p className="mt-5 text-muted-foreground">{t.bio}</p>
            </li>
          ))}
        </ul>
        <div className="mt-20 text-center">
          <h2 className="text-5xl sm:text-6xl">Venha treinar com a gente</h2>
          <TrialCta className="mt-8" />
        </div>
      </div>
    </>
  );
}
