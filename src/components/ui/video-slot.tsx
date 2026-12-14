import type { VideoAsset } from "@/types/content";
import { cn } from "@/lib/utils";
import { PlaceholderArt } from "./placeholder-art";
import { YouTubeFacade } from "./youtube-facade";

interface VideoSlotProps {
  video: VideoAsset;
  tone?: "dark" | "light";
  className?: string;
}

/**
 * Espacio para video institucional.
 * - Con `youtubeId`: carga diferida (el reproductor solo se descarga al pulsar).
 * - Con `file`: video nativo con controles y `preload="none"`.
 * - Sin recurso: placeholder con la proporción final, claramente identificado y sin falsos controles.
 */
export function VideoSlot({ video, tone = "dark", className }: VideoSlotProps) {
  const frame = cn("relative w-full overflow-hidden", tone === "dark" ? "bg-ink-2 text-ivory" : "bg-ivory-2 text-ink", className);

  if (video.youtubeId) {
    return (
      <div className={frame} style={{ aspectRatio: video.aspect }}>
        <YouTubeFacade id={video.youtubeId} title={video.title} poster={video.poster} />
      </div>
    );
  }

  if (video.file) {
    return (
      <div className={frame} style={{ aspectRatio: video.aspect }}>
        <video
          className="absolute inset-0 size-full object-cover"
          src={video.file}
          poster={video.poster ?? undefined}
          controls
          preload="none"
          playsInline
          aria-label={video.title}
        />
      </div>
    );
  }

  return (
    <figure className={frame} style={{ aspectRatio: video.aspect }}>
      <div className="architectural-grid absolute inset-0 opacity-60" />
      <PlaceholderArt variant="columns" className={tone === "light" ? "opacity-70" : undefined} />
      <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5 sm:p-7">
        <span className="flex items-center gap-3">
          <span
            aria-hidden
            className={cn(
              "grid size-11 place-items-center rounded-full border",
              tone === "dark" ? "border-gold/60" : "border-gold-deep/50",
            )}
          >
            <span className={cn("ml-0.5 size-0 border-y-[6px] border-l-[10px] border-y-transparent", tone === "dark" ? "border-l-gold" : "border-l-gold-deep")} />
          </span>
          <span className={cn("type-eyebrow", tone === "dark" ? "text-gold" : "text-gold-deep")}>Video · próximamente</span>
        </span>
        <span className="font-serif text-xl leading-tight sm:text-2xl">{video.title}</span>
        <span className={cn("max-w-sm text-sm", tone === "dark" ? "text-muted-dark" : "text-muted")}>{video.description}</span>
      </figcaption>
    </figure>
  );
}
