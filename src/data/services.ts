import { createVideoAsset } from "@/config/media";
import type { Service } from "@/types/content";

/**
 * Servicios explicados en lenguaje sencillo.
 * Basados en el sitio anterior (asesoría, representación mediante poder autenticado,
 * trámites notariales, conciliaciones y atención a colombianos en el exterior).
 * Los textos son borradores para revisión de la firma.
 */
export const services: Service[] = [
  {
    slug: "asesoria-juridica",
    name: "Asesoría jurídica",
    shortName: "Asesoría",
    problem:
      "Tiene un problema legal, recibió una notificación o debe tomar una decisión importante y no sabe cuáles son sus opciones.",
    whatItIs:
      "Escuchamos su caso concreto, lo analizamos y le planteamos las posibles soluciones, explicadas sin tecnicismos, para que sepa a qué se enfrenta y qué puede hacer.",
    howWeHelp:
      "Puede recibir la orientación por llamada, videollamada, de forma presencial en Popayán o mediante un concepto jurídico escrito, como le resulte más cómodo.",
    howToStart:
      "Cuéntenos su situación por el formulario o por WhatsApp. Le indicaremos los pasos a seguir y el valor de la asesoría antes de comenzar.",
    video: createVideoAsset("Así funciona una asesoría", "Qué esperar de su primera conversación con la firma."),
    status: "borrador",
  },
  {
    slug: "representacion-juridica",
    name: "Representación jurídica",
    shortName: "Representación",
    problem:
      "Necesita que un abogado actúe en su nombre en un proceso o trámite y lo defienda formalmente.",
    whatItIs:
      "Asumimos la gestión de su caso de manera formal, mediante poder autenticado, para adelantar los trámites y actuaciones que su situación requiera.",
    howWeHelp:
      "Le mantenemos informado de cada avance y le explicamos con claridad qué está pasando y qué viene después.",
    howToStart:
      "Después de revisar su caso le explicamos el alcance del acompañamiento, los honorarios y los documentos necesarios para otorgar el poder.",
    video: createVideoAsset("¿Qué significa ser representado?", "El poder, los trámites y su papel en el proceso."),
    status: "borrador",
  },
  {
    slug: "tramites-notariales",
    name: "Trámites notariales",
    shortName: "Notariales",
    problem:
      "Debe hacer una sucesión, un divorcio de mutuo acuerdo, una compraventa o una escritura y quiere hacerlo bien desde el principio.",
    whatItIs:
      "Le asesoramos en los trámites que se realizan ante notaría: le decimos qué documentos reunir, preparamos la solicitud y revisamos que todo esté en orden.",
    howWeHelp:
      "Le acompañamos durante el trámite para evitar reprocesos, demoras y errores en documentos que tienen efectos a largo plazo.",
    howToStart:
      "Indíquenos qué trámite necesita y en qué ciudad. Le enviaremos la lista de requisitos para su caso.",
    video: createVideoAsset("Trámites ante notaría", "Sucesiones, divorcios, escrituras y otros trámites."),
    status: "borrador",
  },
  {
    slug: "conciliacion-extrajudicial",
    name: "Conciliación extrajudicial",
    shortName: "Conciliación",
    problem:
      "Tiene un conflicto con otra persona o empresa y prefiere buscar un acuerdo antes de llegar a un juicio.",
    whatItIs:
      "La conciliación es un espacio para intentar resolver el conflicto mediante un acuerdo. Le explicamos si su caso puede conciliarse y cómo prepararse.",
    howWeHelp:
      "Le orientamos antes y durante la conciliación para que conozca sus derechos y llegue a la audiencia con una posición clara.",
    howToStart:
      "Cuéntenos brevemente el conflicto y con quién lo tiene. Revisaremos si la conciliación es una alternativa adecuada.",
    video: createVideoAsset("La conciliación, paso a paso", "Cuándo conviene buscar un acuerdo."),
    status: "borrador",
  },
  {
    slug: "colombianos-en-el-exterior",
    name: "Atención a colombianos en el exterior",
    shortName: "Desde el exterior",
    problem:
      "Vive fuera de Colombia y tiene asuntos legales pendientes en el país que no puede atender personalmente.",
    whatItIs:
      "Atendemos su caso a distancia, usando medios tecnológicos, para que pueda resolver sus trámites en Colombia sin importar dónde viva.",
    howWeHelp:
      "Coordinamos por llamada, videollamada, correo o WhatsApp y le indicamos cómo otorgar los documentos necesarios desde el exterior.",
    howToStart:
      "Escríbanos indicando su país de residencia y el asunto que necesita resolver en Colombia.",
    video: createVideoAsset("Trámites en Colombia desde el exterior", "Cómo le acompañamos a distancia."),
    status: "borrador",
  },
];
