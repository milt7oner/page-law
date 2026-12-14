import type { ContentStatus, ProcessStep } from "@/types/content";

interface Statement {
  title: string;
  text: string;
  status: ContentStatus;
}

/** "Quiénes somos" adaptado del sitio anterior. */
export const about = {
  kicker: "Calidad y compromiso",
  headline: "Una firma que escucha antes de actuar.",
  paragraphs: [
    "Cuénteme su Caso S.A.S. es una firma de servicios jurídicos conformada por abogados y otros profesionales, con sede en el Centro Histórico de Popayán.",
    "Atendemos a personas y familias en todo el país y a colombianos en el exterior: presencialmente, por llamada, por videollamada o mediante conceptos jurídicos escritos, como le resulte más cómodo.",
    "Nos mueve un sentido social claro: resolver los asuntos legales de nuestros clientes y sus familias de forma ágil, efectiva y accesible.",
  ],
  status: "verificado" as ContentStatus,
};

/**
 * Misión y visión no existen en el sitio anterior.
 * Estos textos son BORRADORES redactados a partir de los compromisos publicados por la firma.
 */
export const mission: Statement = {
  title: "Misión",
  text: "Brindar orientación y representación jurídica con responsabilidad y sentido humano, acercando el servicio legal a personas y familias en Colombia y en el exterior, de manera ágil, clara y accesible.",
  status: "borrador",
};

export const vision: Statement = {
  title: "Visión",
  text: "Ser una firma reconocida por la confianza de sus clientes, por la claridad con que explica cada caso y por su compromiso con el bienestar jurídico de las familias colombianas, dentro y fuera del país.",
  status: "borrador",
};

export const values: { name: string; status: ContentStatus }[] = [
  { name: "Compromiso", status: "borrador" },
  { name: "Cercanía", status: "borrador" },
  { name: "Transparencia", status: "borrador" },
  { name: "Responsabilidad", status: "borrador" },
  { name: "Accesibilidad", status: "borrador" },
];

/**
 * Proceso de atención basado en los "Pasos para agendar" del sitio anterior.
 * Puede reordenarse o editarse libremente.
 */
export const processSteps: ProcessStep[] = [
  {
    title: "Cuéntenos su situación",
    description: "Escríbanos por el formulario, WhatsApp, teléfono o correo. Basta con una descripción general.",
  },
  {
    title: "Escuchamos y revisamos su caso",
    description: "Un integrante del equipo estudia su consulta y se comunica con usted por el medio que prefiera.",
  },
  {
    title: "Le presentamos las alternativas",
    description: "Le explicamos las opciones jurídicas posibles y el valor de la asesoría o representación según su caso.",
  },
  {
    title: "Definimos el acompañamiento",
    description: "Con su aprobación y el pago acordado, formalizamos el servicio; si se requiere, mediante poder autenticado.",
  },
  {
    title: "Trabajamos en su caso",
    description: "Iniciamos las gestiones a la mayor brevedad y le informamos de cada avance.",
  },
];
