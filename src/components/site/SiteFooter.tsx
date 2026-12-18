import { Link } from "@tanstack/react-router";
import { Wordmark } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <Wordmark />
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            Academia de artes marciais. Muay Thai e Boxe para todos os níveis.
          </p>
        </div>
        <div>
          <p className="eyebrow">Navegue</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/modalidades" className="hover:text-primary">Modalidades</Link></li>
            <li><Link to="/equipe" className="hover:text-primary">Equipe</Link></li>
            <li><Link to="/horarios" className="hover:text-primary">Horários</Link></li>
            <li><Link to="/aula-experimental" className="hover:text-primary">Aula experimental</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow">Contato</p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>[Endereço da academia]</li>
            <li>[Telefone / WhatsApp]</li>
            <li>[Instagram]</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} ÊXODO FIGHT HOUSE
      </div>
    </footer>
  );
}
