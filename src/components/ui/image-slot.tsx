import Image from "next/image";
import type { ImageAsset } from "@/types/content";
import { cn } from "@/lib/utils";
import { PlaceholderArt } from "./placeholder-art";

interface ImageSlotProps {
  image: ImageAsset;
  sizes: string;
  priority?: boolean;
  className?: string;
  art?: "arch" | "columns" | "portrait";
  /** Texto del espacio reservado, visible solo cuando no hay fotografía. */
  placeholderLabel?: string;
}

/**
 * Contenedor de fotografía. El padre define la proporción; si no hay imagen
 * se dibuja una composición arquitectónica con la etiqueta del recurso pendiente.
 */
export function ImageSlot({ image, sizes, priority, className, art = "arch", placeholderLabel }: ImageSlotProps) {
  return (
    <div className={cn("relative overflow-hidden bg-ink-2", className)}>
      {image.src ? (
        <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <>
          <div className="architectural-grid absolute inset-0 opacity-50" />
          <PlaceholderArt variant={art} />
          {placeholderLabel && (
            <span className="type-eyebrow absolute bottom-4 left-4 text-[0.6rem] text-gold/80">{placeholderLabel}</span>
          )}
        </>
      )}
    </div>
  );
}
