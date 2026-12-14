import type { TeamMember } from "@/types/content";

/**
 * Perfiles del equipo.
 * IMPORTANTE: no publicar nombres, títulos ni especialidades sin confirmación de cada profesional.
 * Reemplace los placeholders por perfiles reales y cambie `isPlaceholder` a `false`.
 * La fotografía va en /public/images/equipo/ (proporción 4:5 recomendada, mínimo 800×1000 px).
 */
const placeholder = (id: string, role: string): TeamMember => ({
  id,
  name: "Nombre por confirmar",
  role,
  bio: "Perfil profesional pendiente de información verificada por la firma.",
  education: [],
  specialties: [],
  photo: { src: null, alt: "Fotografía pendiente" },
  isPlaceholder: true,
});

export const team: TeamMember[] = [
  placeholder("perfil-1", "Abogado(a)"),
  placeholder("perfil-2", "Abogado(a)"),
  placeholder("perfil-3", "Profesional de apoyo"),
];
