import type { ReactNode } from "react";

export function EditorialCaseSection({ number, label, title, children }: { number: string; label: string; title: string; children: ReactNode }) {
  return <section className="case-block editorial-case-section" aria-labelledby={`case-section-${number}`}>
    <div className="editorial-case-inner">
      <header className="editorial-case-heading"><p className="eyebrow">{number} / {label}</p><h2 id={`case-section-${number}`}>{title}</h2></header>
      {children}
    </div>
  </section>;
}
