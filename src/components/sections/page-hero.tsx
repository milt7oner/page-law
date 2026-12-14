import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/ui/json-ld";
import { breadcrumbJsonLd } from "@/lib/seo";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  breadcrumbs: { name: string; path: string }[];
  children?: ReactNode;
}

/** Encabezado de páginas internas: oscuro, sobrio, con migas de pan y título con máscara. */
export function PageHero({ eyebrow, title, intro, breadcrumbs, children }: PageHeroProps) {
  const trail = [{ name: "Inicio", path: "/" }, ...breadcrumbs];
  return (
    <section className="relative overflow-hidden bg-ink pb-20 pt-36 text-ivory sm:pb-24 sm:pt-44 lg:pb-32 lg:pt-52">
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <div className="architectural-grid absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
      <div className="container-site relative">
        <nav aria-label="Migas de pan">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-muted-dark">
            {trail.map((item, i) => (
              <li key={item.path} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden className="text-gold">/</span>}
                {i === trail.length - 1 ? (
                  <span aria-current="page" className="text-ivory/80">
                    {item.name}
                  </span>
                ) : (
                  <Link href={item.path} className="link-underline hover:text-ivory">
                    {item.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p className="animate-fade-in type-eyebrow mt-12 flex items-center gap-4 text-gold">
          <span aria-hidden className="h-px w-8 bg-gold" />
          {eyebrow}
        </p>
        <h1 className="type-h1 mt-6 max-w-4xl overflow-hidden pb-[0.08em]">
          <span className="animate-mask-up block [animation-delay:150ms]">{title}</span>
        </h1>
        {intro && <div className="animate-fade-in type-lead mt-8 max-w-2xl text-ivory/70 [animation-delay:400ms]">{intro}</div>}
        {children}
      </div>
    </section>
  );
}
