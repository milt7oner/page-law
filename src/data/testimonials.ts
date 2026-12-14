import type { Testimonial } from "@/types/content";

/**
 * Testimonios escritos publicados en el sitio anterior.
 * Por confidencialidad se muestran solo con iniciales y ciudad.
 * Antes del lanzamiento, confirme que existe autorización expresa de cada cliente
 * y cambie `publicationAuthorized` a `true`. Solo se publican los autorizados
 * (o todos, mientras NEXT_PUBLIC_SHOW_CONTENT_FLAGS esté activo, marcados como pendientes).
 */
export const testimonials: Testimonial[] = [
  {
    id: "t-londres",
    quote: "Son personas muy confiables y excelentes profesionales. Te asesoran súper bien.",
    attribution: "J. P.",
    location: "Londres, Inglaterra",
    publicationAuthorized: false,
    source: "Sitio web anterior",
  },
  {
    id: "t-milan",
    quote: "Estoy fuera del país y me ayudaron con algunos trámites pendientes en Colombia. Los recomiendo.",
    attribution: "E. M.",
    location: "Milán, Italia",
    publicationAuthorized: false,
    source: "Sitio web anterior",
  },
  {
    id: "t-nairobi",
    quote: "Excelente servicio profesional. Te explican todo muy bien y su trabajo es muy eficaz.",
    attribution: "J. P.",
    location: "Nairobi, Kenia",
    publicationAuthorized: false,
    source: "Sitio web anterior",
  },
  {
    id: "t-malta",
    quote: "Me gustaron mucho los servicios prestados. Son excelentes profesionales.",
    attribution: "J. M. S.",
    location: "La Valeta, Malta",
    publicationAuthorized: false,
    source: "Sitio web anterior",
  },
];
