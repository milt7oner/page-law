import type { ReactNode } from "react";
import { Reveal } from "@/components/animations/reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  className?: string;
}

/** Encabezado editorial: índice en itálica, etiqueta y titular serif. */
export function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
  tone = "light",
  as: Heading = "h2",
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div className={cn("max-w-3xl", className)}>
      <Reveal>
        <p className={cn("flex items-center gap-4", dark ? "text-gold" : "text-gold-deep")}>
          {index && <span className="type-index">{index}</span>}
          <span aria-hidden className="h-px w-10 bg-current" />
          <span className="type-eyebrow">{eyebrow}</span>
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <Heading className={cn(Heading === "h1" ? "type-h1" : "type-h2", "mt-6")}>{title}</Heading>
      </Reveal>
      {intro && (
        <Reveal delay={0.16}>
          <div className={cn("type-lead mt-6 max-w-2xl", dark ? "text-muted-dark" : "text-muted")}>{intro}</div>
        </Reveal>
      )}
    </div>
  );
}
