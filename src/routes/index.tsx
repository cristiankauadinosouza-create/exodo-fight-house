import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { TrialCta, ghostCtaClass } from "@/components/site/Cta";
import { heroImage, modalityDetails, team } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ÊXODO FIGHT HOUSE — Academia de Muay Thai e Boxe" },
      {
        name: "description",
        content: "Treine Muay Thai e Boxe na ÊXODO FIGHT HOUSE. Agende sua aula experimental e conheça nossa equipe.",
      },
      { property: "og:title", content: "ÊXODO FIGHT HOUSE — Academia de Muay Thai e Boxe" },
      {
        property: "og:description",
        content: "Treine Muay Thai e Boxe na ÊXODO FIGHT HOUSE. Agende sua aula experimental e conheça nossa equipe.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img
          src={heroImage}
          alt="Lutador de mãos enfaixadas em guarda diante do saco de pancadas"
          width={1792}
          height={1008}
          fetchPriority="high"
          className="absolute inset-0 -z-20 size-full object-cover object-[75%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-hero-fade" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-background to-transparent" />
        <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-center px-5 py-24">
          <p className="eyebrow">Muay Thai · Boxe</p>
          <h1 className="mt-5 text-[clamp(3.75rem,13vw,10rem)]">
            Êxodo
            <br />
            <span className="text-ember">Fight House</span>
          </h1>
          <p className="mt-6 max-w-md text-xl text-foreground/85">
            Saia do lugar comum. Treino de verdade, técnica de verdade, para quem está começando e para quem quer ir além.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <TrialCta />
            <Link to="/equipe" className={ghostCtaClass}>
              Conheça a equipe
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Modalidades</p>
            <h2 className="mt-4 text-5xl sm:text-6xl">Escolha sua luta</h2>
          </div>
          <Link to="/modalidades" className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-primary">
            Ver detalhes <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {modalityDetails.map((m) => (
            <Link key={m.name} to="/modalidades" className="group relative block aspect-[4/5] overflow-hidden bg-card">
              <img
                src={m.image}
                alt={m.alt}
                width={1152}
                height={1440}
                loading="lazy"
                className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-background via-background/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <p className="eyebrow">{m.tagline}</p>
                <h3 className="mt-2 text-5xl sm:text-6xl">{m.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 md:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow">Equipe</p>
            <h2 className="mt-4 text-5xl sm:text-6xl">Quem vai treinar você</h2>
            <p className="mt-6 text-muted-foreground">
              Treino com acompanhamento de perto, do primeiro dia em diante.
            </p>
            <Link to="/equipe" className={`${ghostCtaClass} mt-8`}>
              Ver a equipe
            </Link>
          </div>
          <ul className="divide-y divide-border border-y border-border">
            {team.map((t) => (
              <li key={t.name} className="flex items-baseline justify-between gap-6 py-6">
                <span className="font-display text-3xl uppercase">{t.name}</span>
                <span className="shrink-0 text-sm font-semibold uppercase tracking-widest text-primary">{t.modalities}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-28 text-center">
        <h2 className="text-6xl sm:text-8xl">
          A primeira aula <span className="text-ember">é por nossa conta</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
          Venha conhecer a academia, o tatame e a equipe. Escolha a modalidade e o melhor período para você.
        </p>
        <TrialCta className="mt-10" />
      </section>
    </>
  );
}
