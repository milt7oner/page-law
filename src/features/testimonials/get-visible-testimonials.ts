import { siteConfig } from "@/config/site";
import { testimonials } from "@/data/testimonials";

/**
 * Solo se publican testimonios con autorización expresa.
 * Mientras las marcas de contenido estén activas (revisión interna), se muestran también
 * los pendientes para que la firma pueda validarlos.
 */
export function getVisibleTestimonials() {
  return testimonials.filter((item) => item.publicationAuthorized || siteConfig.showContentFlags);
}
