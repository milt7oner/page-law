"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, m } from "motion/react";
import type { Service } from "@/types/content";
import { ContentFlag } from "@/components/ui/content-flag";
import { cn, formatIndex } from "@/lib/utils";

const questions: { key: keyof Pick<Service, "problem" | "whatItIs" | "howWeHelp" | "howToStart">; label: string }[] = [
  { key: "problem", label: "¿Qué problema resolvemos?" },
  { key: "whatItIs", label: "¿En qué consiste?" },
  { key: "howWeHelp", label: "¿Cómo le acompañamos?" },
  { key: "howToStart", label: "¿Cómo empezar?" },
];

/**
 * Pestañas accesibles (patrón WAI-ARIA Tabs): flechas para moverse, Inicio/Fin para los extremos.
 * El video de cada servicio se recibe ya renderizado desde el servidor.
 */
export function ServicesExplorer({ services, videos }: { services: Service[]; videos: Record<string, ReactNode> }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = services[activeIndex];

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const last = services.length - 1;
    const next =
      event.key === "ArrowRight" || event.key === "ArrowDown"
        ? activeIndex === last ? 0 : activeIndex + 1
        : event.key === "ArrowLeft" || event.key === "ArrowUp"
          ? activeIndex === 0 ? last : activeIndex - 1
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  }

  if (!active) return null;

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <div
        role="tablist"
        aria-label="Servicios"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:col-span-4 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-ink/12"
      >
        {services.map((service, i) => {
          const selected = i === activeIndex;
          return (
            <button
              key={service.slug}
              ref={(node) => {
                tabRefs.current[i] = node;
              }}
              id={`tab-${service.slug}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`panel-${service.slug}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveIndex(i)}
              className={cn(
                "group relative flex shrink-0 snap-start items-baseline gap-4 border px-5 py-3 text-left transition-colors duration-300 lg:border-0 lg:border-b lg:border-ink/12 lg:px-0 lg:py-6",
                selected ? "border-ink bg-ink text-ivory lg:bg-transparent lg:text-ink" : "border-ink/15 text-muted hover:text-ink",
              )}
            >
              <span className={cn("type-index hidden text-sm lg:inline", selected ? "text-gold-deep" : "text-muted")}>
                {formatIndex(i)}
              </span>
              <span className="whitespace-nowrap text-sm font-medium lg:whitespace-normal lg:font-serif lg:text-[1.6rem] lg:font-normal lg:leading-tight">
                <span className="lg:hidden">{service.shortName}</span>
                <span className="hidden lg:inline">{service.name}</span>
              </span>
              {selected && (
                <m.span layoutId="service-indicator" className="absolute bottom-[-1px] left-0 hidden h-px w-full bg-gold lg:block" />
              )}
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-8">
        <AnimatePresence mode="wait">
          <m.div
            key={active.slug}
            id={`panel-${active.slug}`}
            role="tabpanel"
            aria-labelledby={`tab-${active.slug}`}
            tabIndex={0}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.45 }}
            className="outline-none"
          >
            <div className="flex flex-wrap items-center gap-4">
              <h3 className="type-h3">{active.name}</h3>
              <ContentFlag status={active.status} className="text-muted" />
            </div>
            <dl className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2">
              {questions.map((question, i) => (
                <div key={question.key} className="border-t border-ink/12 pt-5">
                  <dt className="flex items-baseline gap-3 text-sm font-semibold">
                    <span className="type-index text-gold-deep">{formatIndex(i)}</span>
                    {question.label}
                  </dt>
                  <dd className="mt-3 text-[0.95rem] leading-relaxed text-muted">{active[question.key]}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-12">{videos[active.slug]}</div>
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
