"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { PracticeArea } from "@/types/content";
import { ContentFlag } from "@/components/ui/content-flag";
import { cn, formatIndex } from "@/lib/utils";

/**
 * Índice interactivo de áreas: en escritorio, al pasar el cursor o enfocar un área
 * se actualiza el panel de detalle; en móvil, cada área es un enlace directo a su página.
 */
export function PracticeAreaExplorer({ areas }: { areas: PracticeArea[] }) {
  const [activeSlug, setActiveSlug] = useState(areas[0]?.slug);
  const active = areas.find((area) => area.slug === activeSlug) ?? areas[0];

  return (
    <>
      {/* Móvil y tablet */}
      <ul className="border-t border-ink/12 lg:hidden">
        {areas.map((area, i) => (
          <li key={area.slug} className="border-b border-ink/12">
            <Link href={`/areas/${area.slug}`} className="group flex items-start gap-5 py-6">
              <span className="type-index pt-1.5 text-sm text-gold-deep">{formatIndex(i)}</span>
              <span className="flex-1">
                <span className="block font-serif text-[1.65rem] leading-tight">{area.name}</span>
                <span className="mt-2 block text-sm text-muted">{area.summary}</span>
              </span>
              <ArrowUpRight aria-hidden className="mt-2 size-5 shrink-0 text-gold-deep" strokeWidth={1.25} />
            </Link>
          </li>
        ))}
      </ul>

      {/* Escritorio */}
      <div className="hidden gap-16 lg:grid lg:grid-cols-12">
        <ul className="col-span-6 border-t border-ink/12" aria-label="Áreas de práctica">
          {areas.map((area, i) => {
            const selected = area.slug === active?.slug;
            return (
              <li key={area.slug} className="border-b border-ink/12">
                <Link
                  href={`/areas/${area.slug}`}
                  onMouseEnter={() => setActiveSlug(area.slug)}
                  onFocus={() => setActiveSlug(area.slug)}
                  aria-describedby={selected ? "area-detalle" : undefined}
                  className="group flex items-baseline gap-6 py-5"
                >
                  <span className={cn("type-index text-sm transition-colors", selected ? "text-gold-deep" : "text-muted")}>
                    {formatIndex(i)}
                  </span>
                  <span
                    className={cn(
                      "font-serif text-[clamp(1.6rem,1rem+1.2vw,2.4rem)] leading-tight transition-[color,transform] duration-500 ease-[var(--ease-editorial)]",
                      selected ? "translate-x-2 text-ink" : "text-ink/55",
                    )}
                  >
                    {area.name}
                  </span>
                  <span
                    aria-hidden
                    className={cn("ml-auto h-px bg-gold transition-[width] duration-700 ease-[var(--ease-editorial)]", selected ? "w-16" : "w-0")}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="col-span-5 col-start-8">
          <div className="sticky top-32" id="area-detalle">
            <AnimatePresence mode="wait">
              {active && (
                <m.div
                  key={active.slug}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45 }}
                >
                  <div className="flex items-center gap-4">
                    <span className="h-px w-10 bg-gold" />
                    <ContentFlag status={active.status} className="text-muted" />
                  </div>
                  <p className="type-h3 mt-6">{active.summary}</p>
                  <p className="type-body mt-5 text-muted">{active.description}</p>
                  {active.services.length > 0 && (
                    <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm xl:grid-cols-2">
                      {active.services.map((service) => (
                        <li key={service} className="flex gap-3">
                          <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-gold" />
                          {service}
                        </li>
                      ))}
                    </ul>
                  )}
                  <Link
                    href={`/areas/${active.slug}`}
                    className="link-underline mt-10 inline-flex items-center gap-2 pb-1 text-sm font-semibold uppercase tracking-[0.14em]"
                  >
                    Conocer {active.name}
                    <ArrowUpRight aria-hidden className="size-4 text-gold-deep" strokeWidth={1.5} />
                  </Link>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </>
  );
}
