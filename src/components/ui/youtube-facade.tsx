"use client";

import { useState } from "react";
import { Play } from "lucide-react";

/**
 * Fachada ligera de YouTube: muestra la miniatura y solo inserta el iframe
 * (dominio youtube-nocookie) cuando la persona decide reproducir el video.
 */
export function YouTubeFacade({ id, title, poster }: { id: string; title: string; poster: string | null }) {
  const [active, setActive] = useState(false);

  if (active) {
    return (
      <iframe
        className="absolute inset-0 size-full"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setActive(true)}
      className="group absolute inset-0 size-full"
      aria-label={`Reproducir video: ${title}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- miniatura externa liviana, sin optimización necesaria */}
      <img
        src={poster ?? `https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        loading="lazy"
        className="absolute inset-0 size-full object-cover opacity-80 transition-opacity duration-500 group-hover:opacity-100"
      />
      <span className="absolute inset-0 bg-ink/30" />
      <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-gold bg-ink/60 text-ivory backdrop-blur-sm transition-transform duration-500 group-hover:scale-105">
        <Play aria-hidden className="ml-0.5 size-5" strokeWidth={1.5} />
      </span>
    </button>
  );
}
