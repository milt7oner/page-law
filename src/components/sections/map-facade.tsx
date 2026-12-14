"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { PlaceholderArt } from "@/components/ui/placeholder-art";

/**
 * Mapa con carga bajo demanda: Google Maps (y sus cookies) solo se cargan
 * cuando la persona lo solicita. Mejora el rendimiento y la privacidad.
 */
export function MapFacade({ query, label }: { query: string; label: string }) {
  const [loaded, setLoaded] = useState(false);
  const encoded = encodeURIComponent(query);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink-2 text-ivory lg:aspect-auto lg:h-full lg:min-h-[420px]">
      {loaded ? (
        <iframe
          title={`Mapa: ${label}`}
          src={`https://www.google.com/maps?q=${encoded}&output=embed`}
          className="absolute inset-0 size-full grayscale"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <>
          <div className="architectural-grid absolute inset-0" />
          <PlaceholderArt variant="arch" className="opacity-60" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-6 text-center">
            <MapPin aria-hidden className="size-7 text-gold" strokeWidth={1.25} />
            <p className="max-w-xs font-serif text-2xl leading-snug">{label}</p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setLoaded(true)}
                className="min-h-11 border border-ivory/30 px-5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors hover:border-gold"
              >
                Cargar mapa
              </button>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encoded}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center px-5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-soft hover:text-ivory"
              >
                Abrir en Google Maps
              </a>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
