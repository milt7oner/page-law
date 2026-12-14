import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Logotipo tipográfico provisional.
 * Cuando la firma entregue el logotipo definitivo en vector, guárdelo en
 * /public/brand/logo.svg y reemplace el contenido de este componente por <Image>.
 */
export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Cuénteme su Caso — Inicio"
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <span
        aria-hidden
        className="grid size-9 place-items-center border border-gold/70 font-serif text-lg italic leading-none text-gold transition-colors duration-500 group-hover:border-gold-soft"
      >
        C
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.3rem] tracking-tight">Cuénteme su Caso</span>
        <span className="mt-1 text-[0.55rem] font-semibold uppercase tracking-[0.3em] opacity-60">Abogados · Popayán</span>
      </span>
    </Link>
  );
}
