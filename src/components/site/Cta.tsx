import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const ctaClass =
  "inline-flex h-13 items-center justify-center gap-3 bg-primary px-7 font-display text-lg uppercase tracking-wide text-primary-foreground shadow-ember transition-transform hover:-translate-y-0.5 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-60";

export const ghostCtaClass =
  "inline-flex h-13 items-center justify-center gap-3 border border-foreground/40 px-7 font-display text-lg uppercase tracking-wide text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring";

export function TrialCta({ className, label = "Agendar aula experimental" }: { className?: string; label?: string }) {
  return (
    <Link to="/aula-experimental" className={cn(ctaClass, className)}>
      {label}
      <ArrowRight className="size-5" aria-hidden />
    </Link>
  );
}
