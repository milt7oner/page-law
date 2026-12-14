import { siteConfig } from "@/config/site";
import type { ContentStatus } from "@/types/content";
import { cn } from "@/lib/utils";

const labels: Record<Exclude<ContentStatus, "verificado">, string> = {
  borrador: "Borrador · pendiente de aprobación",
  "por-confirmar": "Por confirmar",
};

/**
 * Marca discreta para contenido pendiente de validación por la firma.
 * Se oculta globalmente con NEXT_PUBLIC_SHOW_CONTENT_FLAGS=false.
 */
export function ContentFlag({
  status,
  label,
  className,
}: {
  status: ContentStatus;
  label?: string;
  className?: string;
}) {
  if (!siteConfig.showContentFlags || status === "verificado") return null;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border border-dashed border-current/40 px-2 py-1 font-sans text-[0.62rem] font-semibold uppercase not-italic tracking-[0.14em]",
        className,
      )}
    >
      <span aria-hidden className="size-1 rounded-full bg-current" />
      {label ?? labels[status]}
    </span>
  );
}
