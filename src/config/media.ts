import type { ImageAsset, VideoAsset } from "@/types/content";

/**
 * Rutas centralizadas de fotografías y videos institucionales.
 * Mientras un recurso valga `null`, el sitio muestra un espacio reservado con la proporción correcta.
 * Para reemplazarlos: copie el archivo en /public/images o /public/videos y actualice la ruta aquí.
 */

export const images = {
  hero: { src: null, alt: "Fotografía institucional de la oficina de Cuénteme su Caso en Popayán" },
  philosophy: { src: null, alt: "Equipo de Cuénteme su Caso en reunión de trabajo" },
  office: { src: null, alt: "Fachada de la oficina en el Centro Histórico de Popayán" },
} satisfies Record<string, ImageAsset>;

const video = (
  title: string,
  description: string,
  aspect: VideoAsset["aspect"] = "16/9",
): VideoAsset => ({ title, description, youtubeId: null, file: null, poster: null, aspect });

export const videos = {
  firm: video("Presentación de la firma", "Quiénes somos y cómo entendemos el servicio jurídico."),
  missionVision: video("Misión y visión", "El propósito que orienta nuestro trabajo.", "4/5"),
  team: video("Conozca al equipo", "Las personas que escucharán y acompañarán su caso."),
  areas: video("Nuestras áreas de práctica", "Un recorrido por los asuntos en los que trabajamos."),
  testimonials: video("Historias de acompañamiento", "Testimonios autorizados por nuestros clientes.", "9/16"),
} satisfies Record<string, VideoAsset>;

export { video as createVideoAsset };
