"use client";

import { m, type Variants } from "motion/react";
import type { ReactNode } from "react";

type RevealVariant = "fade-up" | "fade" | "clip" | "line";

const variants: Record<RevealVariant, Variants> = {
  "fade-up": { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } },
  fade: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
  // Revelado de imágenes: la máscara se abre de abajo hacia arriba
  clip: { hidden: { clipPath: "inset(100% 0% 0% 0%)" }, visible: { clipPath: "inset(0% 0% 0% 0%)" } },
  // Líneas doradas finas que se dibujan de izquierda a derecha
  line: { hidden: { scaleX: 0 }, visible: { scaleX: 1 } },
};

const durations: Record<RevealVariant, number> = { "fade-up": 0.9, fade: 1, clip: 1.4, line: 1.6 };

interface RevealProps {
  children?: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "span";
}

/** Aparición progresiva al entrar en pantalla (una sola vez). */
export function Reveal({ children, variant = "fade-up", delay = 0, className, as = "div" }: RevealProps) {
  const Component = m[as];
  return (
    <Component
      className={className}
      style={variant === "line" ? { transformOrigin: "left" } : undefined}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      variants={variants[variant]}
      transition={{ duration: durations[variant], delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}
