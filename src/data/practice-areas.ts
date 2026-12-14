import type { PracticeArea } from "@/types/content";

/**
 * Áreas jurídicas publicadas en el sitio anterior.
 * Los nombres y los servicios listados provienen de ese sitio; las descripciones
 * son borradores en lenguaje sencillo que la firma debe revisar.
 * Para agregar un área: añada un objeto con un `slug` único; la página /areas/[slug] se genera sola.
 */
export const practiceAreas: PracticeArea[] = [
  {
    slug: "derecho-de-familia",
    name: "Derecho de Familia",
    summary: "Decisiones que cambian la vida familiar, acompañadas con claridad y respeto.",
    description:
      "Cuando una familia atraviesa un divorcio, la repartición de bienes o una sucesión, las decisiones jurídicas también son decisiones personales. Le explicamos sus opciones, los pasos del trámite y lo que cada camino implica, para que decida con tranquilidad.",
    services: [
      "Divorcios",
      "Liquidación de sociedad conyugal y patrimonial",
      "Sucesiones",
      "Constitución y cancelación de patrimonio de familia",
      "Afectación a vivienda familiar",
      "Cambio o corrección de nombre",
    ],
    image: { src: null, alt: "Derecho de familia" },
    status: "borrador",
  },
  {
    slug: "derecho-civil",
    name: "Derecho Civil",
    summary: "Bienes, contratos y obligaciones entre personas.",
    description:
      "Comprar o vender una propiedad, constituir una hipoteca o enfrentar un cobro son situaciones en las que un error puede costar caro. Revisamos su caso, le explicamos sus derechos y obligaciones, y le acompañamos en la negociación, el trámite o el proceso.",
    services: [
      "Compraventa de bienes muebles e inmuebles",
      "Hipotecas y escrituración",
      "Inventarios solemnes de bienes",
      "Procesos con entidades financieras",
    ],
    image: { src: null, alt: "Derecho civil" },
    status: "borrador",
  },
  {
    slug: "derecho-laboral",
    name: "Derecho Laboral",
    summary: "Relaciones de trabajo y sus derechos.",
    description:
      "Las relaciones de trabajo generan derechos y deberes tanto para quien trabaja como para quien contrata. Escuchamos su situación y le orientamos sobre las alternativas jurídicas que existen en su caso.",
    services: [],
    image: { src: null, alt: "Derecho laboral" },
    status: "borrador",
  },
  {
    slug: "derecho-comercial",
    name: "Derecho Comercial",
    summary: "Asuntos jurídicos de la actividad empresarial.",
    description:
      "Emprender, administrar un negocio o resolver un desacuerdo comercial exige decisiones bien informadas. Le ayudamos a entender el panorama jurídico de su actividad y las opciones disponibles.",
    services: [],
    image: { src: null, alt: "Derecho comercial" },
    status: "borrador",
  },
  {
    slug: "derecho-administrativo",
    name: "Derecho Administrativo",
    summary: "Su relación con las entidades del Estado.",
    description:
      "Cuando un asunto involucra a una entidad pública, los trámites, los plazos y los recursos tienen reglas propias. Le orientamos sobre cómo actuar frente a la administración y qué alternativas tiene.",
    services: [],
    image: { src: null, alt: "Derecho administrativo" },
    status: "borrador",
  },
  {
    slug: "derecho-publico",
    name: "Derecho Público",
    summary: "Asuntos de interés general y del Estado.",
    description:
      "Algunos asuntos tienen que ver con la organización del Estado y con los derechos de las personas frente a él. Revisamos su situación y le explicamos, en términos sencillos, qué puede hacer.",
    services: [],
    image: { src: null, alt: "Derecho público" },
    status: "borrador",
  },
  {
    slug: "asesorias-notariales",
    name: "Asesorías Notariales",
    summary: "Trámites ante notaría, sin vueltas innecesarias.",
    description:
      "Muchos asuntos familiares y patrimoniales pueden resolverse ante notaría. Le explicamos qué documentos necesita, preparamos el trámite y le acompañamos hasta su firma.",
    services: [
      "Sucesiones",
      "Divorcios",
      "Compraventa de bienes muebles e inmuebles",
      "Hipotecas",
      "Escrituración",
      "Cambio o corrección de nombre",
      "Liquidación de sociedad conyugal y patrimonial",
      "Creación y cancelación de patrimonio de familia",
      "Creación y cancelación de afectación a vivienda familiar",
      "Inventarios solemnes de bienes",
    ],
    image: { src: null, alt: "Asesorías notariales" },
    status: "verificado",
  },
  {
    slug: "asesorias-complementarias",
    name: "Asesorías Complementarias",
    summary: "Conciliación, tránsito, finanzas y asuntos inmobiliarios.",
    description:
      "Además de la asesoría y representación en las áreas principales, la firma acompaña asuntos que suelen surgir junto a ellas y que conviene resolver con orientación profesional.",
    services: [
      "Conciliaciones extrajudiciales",
      "Asesorías de tránsito",
      "Asesorías financieras y contables",
      "Asesorías inmobiliarias",
      "Compra de sentencias o conciliaciones judiciales de orden nacional",
    ],
    image: { src: null, alt: "Asesorías complementarias" },
    status: "verificado",
  },
];

export function getPracticeArea(slug: string): PracticeArea | undefined {
  return practiceAreas.find((area) => area.slug === slug);
}
