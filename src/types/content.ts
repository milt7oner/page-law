/**
 * Estado editorial de cada bloque de contenido.
 * - "verificado": proviene del sitio anterior o fue confirmado por la firma.
 * - "borrador": texto sugerido que la firma debe revisar y aprobar.
 * - "por-confirmar": dato que falta y se muestra como espacio reservado.
 */
export type ContentStatus = "verificado" | "borrador" | "por-confirmar";

export interface ImageAsset {
  /** Ruta en /public o URL autorizada en next.config.ts. `null` muestra un placeholder. */
  src: string | null;
  alt: string;
}

export interface VideoAsset {
  title: string;
  description: string;
  /** ID de YouTube (lo que va después de `v=`). Tiene prioridad sobre `file`. */
  youtubeId: string | null;
  /** Ruta a un archivo propio en /public/videos (mp4/webm). */
  file: string | null;
  poster: string | null;
  aspect: "16/9" | "4/5" | "9/16" | "1/1";
}

export interface PracticeArea {
  slug: string;
  name: string;
  /** Frase breve para listados. */
  summary: string;
  /** Explicación en lenguaje sencillo. */
  description: string;
  /** Situaciones o trámites relacionados. */
  services: string[];
  image: ImageAsset;
  status: ContentStatus;
}

export interface Service {
  slug: string;
  name: string;
  shortName: string;
  problem: string;
  whatItIs: string;
  howWeHelp: string;
  howToStart: string;
  video: VideoAsset;
  status: ContentStatus;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  education: string[];
  /** Solo especialidades verificadas por la firma. */
  specialties: string[];
  photo: ImageAsset;
  isPlaceholder: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  /** Iniciales u otra referencia no identificable. */
  attribution: string;
  location: string;
  /** Debe ser `true` solo si existe autorización expresa y documentada del cliente. */
  publicationAuthorized: boolean;
  source: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  status: ContentStatus;
}

export interface ProcessStep {
  title: string;
  description: string;
}
