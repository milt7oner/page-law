"use client";

import { useEffect, useState } from "react";

/** Devuelve el id de la sección visible en la parte media de la pantalla. */
export function useActiveSection(sectionIds: string[], enabled: boolean): string | null {
  const [active, setActive] = useState<string | null>(null);
  const key = sectionIds.join("|");

  useEffect(() => {
    if (!enabled) return;
    const elements = key
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) setActive(id);
          // Al salir de la sección activa (p. ej. volviendo al Hero) se limpia el indicador
          else setActive((current) => (current === id ? null : current));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      setActive(null);
    };
  }, [key, enabled]);

  return enabled ? active : null;
}
