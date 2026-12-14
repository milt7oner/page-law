import type { ReactNode } from "react";
import { ContentFlag } from "@/components/ui/content-flag";

export interface LegalSection {
  title: string;
  body: ReactNode;
}

/**
 * Plantilla de documentos legales. El contenido es una ESTRUCTURA editable,
 * no un texto jurídico definitivo: debe ser revisado y aprobado por la firma.
 */
export function LegalDocument({ sections, updatedAt }: { sections: LegalSection[]; updatedAt: string | null }) {
  return (
    <section className="bg-ivory py-20 sm:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-32">
            <ContentFlag status="borrador" label="Documento en revisión jurídica" className="text-muted" />
            <p className="mt-6 text-xs text-muted">
              Última actualización: {updatedAt ?? "pendiente de aprobación"}
            </p>
            <nav aria-label="Contenido del documento" className="mt-8 hidden lg:block">
              <ol className="space-y-2 text-sm text-muted">
                {sections.map((section, i) => (
                  <li key={section.title}>
                    <a href={`#seccion-${i + 1}`} className="link-underline hover:text-ink">
                      {i + 1}. {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </aside>
        <div className="max-w-3xl lg:col-span-8 lg:col-start-5">
          {sections.map((section, i) => (
            <article key={section.title} id={`seccion-${i + 1}`} className="border-t border-ink/12 py-10 first:border-t-0 first:pt-0">
              <h2 className="type-h3">
                <span className="type-index mr-3 text-gold-deep">{i + 1}.</span>
                {section.title}
              </h2>
              <div className="type-body mt-5 space-y-4 text-muted [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-ink">
                {section.body}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Marcador visible para datos que la firma debe completar. */
export function Pending({ children }: { children: ReactNode }) {
  return <mark className="bg-gold-soft/30 px-1 text-ink">[{children}]</mark>;
}
