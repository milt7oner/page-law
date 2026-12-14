import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline" | "text";
type Tone = "dark" | "light";

interface ButtonStyleOptions {
  variant?: Variant;
  /** Tono del fondo sobre el que se ubica el botón. */
  tone?: Tone;
  className?: string;
}

/**
 * Botones institucionales: sin rellenos dorados.
 * El dorado aparece solo como hairline en hover y en el ícono.
 */
export function buttonClasses({ variant = "solid", tone = "light", className }: ButtonStyleOptions = {}) {
  const base =
    "group relative inline-flex min-h-12 items-center justify-center gap-3 text-[0.8rem] font-semibold uppercase tracking-[0.16em] transition-[color,background-color,border-color,box-shadow] duration-500 ease-[var(--ease-editorial)] disabled:cursor-not-allowed disabled:opacity-60";

  const variants: Record<Variant, Record<Tone, string>> = {
    solid: {
      light: "bg-ink px-7 text-ivory hover:shadow-[inset_0_-1px_0_var(--color-gold)] hover:bg-ink-2",
      dark: "bg-ivory px-7 text-ink hover:bg-paper hover:shadow-[inset_0_-2px_0_var(--color-gold)]",
    },
    outline: {
      light: "border border-ink/25 px-7 text-ink hover:border-gold-deep",
      dark: "border border-ivory/30 px-7 text-ivory hover:border-gold",
    },
    text: {
      light: "min-h-11 px-0 text-ink hover:text-gold-deep",
      dark: "min-h-11 px-0 text-ivory hover:text-gold-soft",
    },
  };

  return cn(base, variants[variant][tone], className);
}

interface ButtonLinkProps extends ButtonStyleOptions, Omit<ComponentProps<typeof Link>, "className"> {
  children: ReactNode;
  icon?: boolean;
}

export function ButtonLink({ variant, tone, className, children, icon = true, ...props }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses({ variant, tone, className })} {...props}>
      <span>{children}</span>
      {icon && (
        <ArrowUpRight
          aria-hidden
          className="size-4 text-gold transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          strokeWidth={1.5}
        />
      )}
    </Link>
  );
}

interface ExternalButtonProps extends ButtonStyleOptions, Omit<ComponentProps<"a">, "className"> {
  children: ReactNode;
}

/** Enlace externo (WhatsApp, redes, mapas) con apertura segura en nueva pestaña. */
export function ExternalButton({ variant, tone, className, children, ...props }: ExternalButtonProps) {
  return (
    <a
      className={buttonClasses({ variant, tone, className })}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    >
      {children}
    </a>
  );
}
