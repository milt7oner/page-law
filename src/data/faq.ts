import type { FaqItem } from "@/types/content";

/**
 * Preguntas frecuentes. Las respuestas se basan en lo publicado en el sitio anterior
 * y evitan prometer condiciones no confirmadas. Las marcadas "por-confirmar" requieren datos de la firma.
 */
export const faq: FaqItem[] = [
  {
    id: "primera-consulta",
    question: "¿Cómo inicio mi primera consulta?",
    answer:
      "Cuéntenos su caso mediante el formulario de este sitio, por WhatsApp, por teléfono o por correo electrónico. Con una descripción general es suficiente: revisaremos su situación y le indicaremos los pasos a seguir según su necesidad.",
    status: "verificado",
  },
  {
    id: "modalidad",
    question: "¿La atención es presencial o virtual?",
    answer:
      "Ambas. Puede visitarnos en nuestra oficina del Centro Histórico de Popayán o recibir atención por llamada, videollamada o mediante conceptos jurídicos escritos, como le resulte más cómodo.",
    status: "verificado",
  },
  {
    id: "exterior",
    question: "¿Puedo resolver trámites legales en Colombia si vivo en el extranjero?",
    answer:
      "Sí. Usamos medios tecnológicos para atender los asuntos jurídicos de nuestros clientes sin importar su lugar de residencia. Le indicaremos cómo otorgar desde el exterior los documentos que su caso requiera.",
    status: "verificado",
  },
  {
    id: "cobertura",
    question: "¿En qué lugares prestan sus servicios?",
    answer:
      "Prestamos servicios a nivel nacional y a colombianos en el exterior. Nuestra oficina está en Popayán, Cauca.",
    status: "verificado",
  },
  {
    id: "documentos",
    question: "¿Qué documentos necesito para la consulta?",
    answer:
      "Para empezar no necesita enviar documentos. Después de conocer su caso le diremos cuáles son necesarios y por qué medio seguro hacerlos llegar. Por favor, no adjunte documentos confidenciales a través del formulario público.",
    status: "verificado",
  },
  {
    id: "honorarios",
    question: "¿Cuánto cuestan sus servicios?",
    answer:
      "Cada caso es distinto. Después de conocer su situación hacemos una valoración y le informamos el valor de la asesoría o representación antes de iniciar cualquier gestión.",
    status: "verificado",
  },
  {
    id: "tiempo-respuesta",
    question: "¿En cuánto tiempo me responden?",
    answer:
      "Respondemos a la mayor brevedad por el medio de contacto que usted elija. El tiempo exacto de respuesta depende del volumen de solicitudes.",
    status: "por-confirmar",
  },
  {
    id: "contratacion",
    question: "¿Cómo contrato sus servicios?",
    answer:
      "Primero revisamos su consulta y le informamos el valor según su caso. Una vez usted aprueba y envía el comprobante de pago, iniciamos las gestiones. Cuando se requiere representación, se formaliza mediante poder autenticado.",
    status: "verificado",
  },
];
