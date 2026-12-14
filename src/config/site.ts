/**
 * Configuración institucional centralizada.
 * Los datos de contacto provienen del sitio anterior (cunteme-su-caso.com).
 * Los campos en `null` están pendientes de confirmación por parte de la firma.
 */
export const siteConfig = {
  name: "Cuénteme su Caso",
  legalName: "Cuénteme su Caso S.A.S.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.cunteme-su-caso.com").replace(/\/$/, ""),
  locale: "es_CO",
  tagline: "Asesoría y representación jurídica en derecho colombiano",
  description:
    "Firma de abogados en Popayán, Cauca. Asesoría y representación jurídica en derecho de familia, civil, laboral, comercial y administrativo, trámites notariales y conciliaciones, con atención presencial y virtual en Colombia y para colombianos en el exterior.",

  contact: {
    phones: [
      { label: "Línea 1", display: "+57 301 432 1991", tel: "+573014321991" },
      { label: "Línea 2", display: "+57 300 871 0760", tel: "+573008710760" },
    ],
    email: "cuentemesucasocolombia@gmail.com",
    address: {
      street: "Carrera 10 # 5-33, Oficina 101",
      neighborhood: "Centro Histórico",
      city: "Popayán",
      region: "Cauca",
      country: "Colombia",
      countryCode: "CO",
    },
    /** Pendiente: la firma debe confirmar su horario de atención. */
    hours: null as string | null,
    mapsQuery: "Carrera 10 # 5-33, Centro Histórico, Popayán, Cauca, Colombia",
  },

  whatsapp: {
    /**
     * Número en formato internacional sin "+" (ej. 573014321991).
     * Si está definido se usa wa.me con mensaje prellenado;
     * si no, se usa el enlace corto publicado en el sitio anterior.
     */
    number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || null,
    fallbackLink: "https://wa.me/message/J4WBP32UFNY6F1",
    defaultMessage: "Hola, quisiera contarles mi caso y recibir orientación.",
  },

  social: [
    { label: "Facebook", href: "https://www.facebook.com/Cuentemesucasoo" },
    // Pendiente: confirmar el usuario de Instagram (el sitio anterior usa un enlace de invitación).
    { label: "Instagram", href: "https://www.instagram.com/invites/contact/?i=1arutqpwiqtt9" },
  ] as const,

  coverage: "Colombia y colombianos en el exterior",

  /**
   * Muestra etiquetas discretas ("Borrador", "Por confirmar") sobre el contenido pendiente.
   * Desactivar con NEXT_PUBLIC_SHOW_CONTENT_FLAGS=false cuando la firma apruebe los textos.
   */
  showContentFlags: process.env.NEXT_PUBLIC_SHOW_CONTENT_FLAGS !== "false",

  /**
   * Permite que los buscadores indexen el sitio. Desactivado por defecto para que las versiones
   * de revisión (con borradores) no aparezcan en Google. Activar con NEXT_PUBLIC_ALLOW_INDEXING=true
   * solo en el despliegue definitivo con el dominio real.
   */
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
} as const;

export const fullAddress = `${siteConfig.contact.address.street}, ${siteConfig.contact.address.neighborhood}, ${siteConfig.contact.address.city}, ${siteConfig.contact.address.region}`;
