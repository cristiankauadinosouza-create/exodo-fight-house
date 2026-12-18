import type { ReactNode } from "react";

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 text-5xl sm:text-7xl">{title}</h1>
        {children ? <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{children}</p> : null}
      </div>
    </header>
  );
}
