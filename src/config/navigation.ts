export interface NavItem {
  label: string;
  href: string;
  /** Id de la sección en la página de inicio, para marcar el estado activo al hacer scroll. */
  sectionId?: string;
}

export const mainNavigation: NavItem[] = [
  { label: "La firma", href: "/nosotros" },
  { label: "Áreas", href: "/areas" },
  { label: "Servicios", href: "/servicios" },
  { label: "Cómo trabajamos", href: "/#proceso", sectionId: "proceso" },
  { label: "Preguntas", href: "/#preguntas", sectionId: "preguntas" },
  { label: "Contacto", href: "/contacto" },
];

export const legalNavigation: NavItem[] = [
  { label: "Aviso de privacidad", href: "/privacidad" },
  { label: "Política de tratamiento de datos", href: "/tratamiento-de-datos" },
];

export const primaryCta = { label: "Cuéntenos su caso", href: "/contacto#formulario" } as const;
