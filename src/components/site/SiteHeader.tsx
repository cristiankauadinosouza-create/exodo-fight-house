import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

const nav = [
  { to: "/modalidades", label: "Modalidades" },
  { to: "/equipe", label: "Equipe" },
  { to: "/horarios", label: "Horários" },
] as const;

export function Wordmark() {
  return (
    <span className="font-display text-2xl uppercase leading-none tracking-wide">
      Êxodo <span className="text-primary">Fight House</span>
    </span>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link to="/" aria-label="ÊXODO FIGHT HOUSE — início" onClick={() => setOpen(false)}>
          <Wordmark />
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm font-semibold uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-primary" }}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/aula-experimental"
            className="bg-primary px-5 py-2.5 font-display text-base uppercase tracking-wide text-primary-foreground"
          >
            Aula experimental
          </Link>
        </nav>
        <button
          type="button"
          className="grid size-10 place-items-center border border-border md:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open ? (
        <nav aria-label="Menu" className="border-t border-border bg-background px-5 py-4 md:hidden">
          <ul className="flex flex-col gap-1">
            {nav.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-display text-2xl uppercase"
                  activeProps={{ className: "text-primary" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/aula-experimental"
                onClick={() => setOpen(false)}
                className="mt-2 block bg-primary px-5 py-3 text-center font-display text-xl uppercase text-primary-foreground"
              >
                Aula experimental
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
