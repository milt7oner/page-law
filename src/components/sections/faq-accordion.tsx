"use client";

import { useId, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Plus } from "lucide-react";
import type { FaqItem } from "@/types/content";
import { ContentFlag } from "@/components/ui/content-flag";
import { cn } from "@/lib/utils";

/** Acordeón accesible: botones con aria-expanded y regiones etiquetadas. */
export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const baseId = useId();

  return (
    <ul className="border-t border-ink/12">
      {items.map((item) => {
        const open = openId === item.id;
        const buttonId = `${baseId}-${item.id}-button`;
        const panelId = `${baseId}-${item.id}-panel`;
        return (
          <li key={item.id} className="border-b border-ink/12">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId(open ? null : item.id)}
                className="group flex w-full items-start justify-between gap-6 py-6 text-left"
              >
                <span className={cn("font-serif text-[1.35rem] leading-snug transition-colors sm:text-[1.6rem]", open ? "text-ink" : "text-ink/80 group-hover:text-ink")}>
                  {item.question}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "mt-1 grid size-9 shrink-0 place-items-center rounded-full border transition-[transform,border-color] duration-500 ease-[var(--ease-editorial)]",
                    open ? "rotate-45 border-gold-deep text-gold-deep" : "border-ink/20 group-hover:border-gold-deep",
                  )}
                >
                  <Plus className="size-4" strokeWidth={1.5} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {open && (
                <m.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  className="overflow-hidden"
                >
                  <div className="max-w-2xl pb-8 pr-12">
                    <p className="type-body text-muted">{item.answer}</p>
                    <ContentFlag status={item.status} className="mt-4 text-muted" />
                  </div>
                </m.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
