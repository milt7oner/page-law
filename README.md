# Cuénteme su Caso — Sitio web institucional

Sitio web de **Cuénteme su Caso S.A.S.**, firma de servicios jurídicos con sede en el Centro Histórico de Popayán (Cauca), que atiende a personas y familias en toda Colombia y a colombianos en el exterior.

Concepto creativo: **Elegancia jurídica contemporánea**. Es un diseño editorial sobre una base negra y blanco cálido, con el dorado reservado a líneas finas, índices y estados interactivos.

---

## 1. Objetivo del sitio

Que una persona que llega por primera vez **entienda en qué puede ayudarle la firma, confíe en ella y la contacte sin fricción**. Todo el recorrido conduce al CTA principal, **"Cuéntenos su caso"** (formulario), y a los canales directos: WhatsApp, teléfono y correo.

Narrativa de la portada: impacto (Hero) → quiénes somos → quién le atiende → áreas → servicios → experiencias → proceso → dudas frecuentes → formulario → contacto → cierre.

## 2. Tecnologías

| Herramienta | Uso |
| --- | --- |
| **Next.js 16** (App Router, Cache Components, Turbopack) | Framework, rutas, SEO y Server Actions |
| **TypeScript** (modo estricto) | Tipado de todo el proyecto |
| **Tailwind CSS 4** | Sistema de diseño (tokens en `src/app/globals.css`) |
| **Motion** (`motion/react`, LazyMotion) | Animaciones de entrada, menú, acordeones y pestañas |
| **React Hook Form + Zod** | Formulario con validación compartida entre cliente y servidor |
| **Lucide React** | Iconografía de interfaz |
| **next/font** | Cormorant Garamond (titulares) + Manrope (texto), autoalojadas |
| **next/image** | Optimización de fotografías (AVIF/WebP) |

No se usa GSAP: las animaciones del sitio no lo requieren y así se ahorra peso.

## 3. Requisitos previos

- Node.js **20.9 o superior** (probado con Node 24)
- npm 10 o superior

## 4. Instalación

```bash
npm install
cp .env.example .env.local   # luego complete los valores
npm run dev                  # http://localhost:3000
```

## 5. Variables de entorno

Todas están documentadas en [`.env.example`](.env.example).

| Variable | Obligatoria | Descripción |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Sí, en producción | Dominio definitivo. Alimenta canonical, Open Graph, sitemap y Schema.org |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Recomendada | Número de WhatsApp Business (solo dígitos). Habilita mensajes prellenados |
| `NEXT_PUBLIC_SHOW_CONTENT_FLAGS` | No | `true` muestra las marcas "Borrador / Por confirmar". Use `false` al lanzar |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Sí, al lanzar | `true` permite que los buscadores indexen el sitio. Por defecto está desactivado (`robots.txt` bloquea el rastreo y las páginas llevan `noindex`) para que las versiones de revisión no aparezcan en Google |
| `CONTACT_WEBHOOK_URL` | Sí, para recibir el formulario | Endpoint que recibe cada solicitud como JSON |
| `CONTACT_WEBHOOK_SECRET` | No | Se envía como `Authorization: Bearer …` |

## 6. Comandos

| Comando | Acción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilación de producción (incluye verificación de TypeScript) |
| `npm start` | Sirve la compilación de producción |
| `npm run lint` | ESLint (reglas de Next.js, Core Web Vitals y React Compiler) |
| `npx tsc --noEmit` | Verificación de tipos (ejecute antes `npx next typegen` si aún no hay build) |

## 7. Estructura de carpetas

```
src/
  app/                      Rutas (App Router)
    page.tsx                Portada
    nosotros/  servicios/  areas/  areas/[slug]/  contacto/
    privacidad/  tratamiento-de-datos/
    layout.tsx              Fuentes, header, footer, accesos flotantes, Schema.org
    globals.css             SISTEMA DE DISEÑO (colores, tipografía, utilidades)
    sitemap.ts  robots.ts  opengraph-image.tsx  icon.svg  not-found.tsx
  components/
    animations/             MotionProvider (LazyMotion + reduced motion) y Reveal
    layout/                 Logo, footer, accesos flotantes (WhatsApp + asistente)
    navigation/             Header con menú móvil e indicador de sección activa
    sections/               Una sección por archivo (hero, philosophy, team, …)
    ui/                     Botones, VideoSlot, ImageSlot, ContentFlag, íconos…
  features/
    contact/                Esquema Zod, Server Action, envío (webhook) y formulario
    chatbot/                Contrato de proveedor, flujo guiado y panel del asistente
    testimonials/           Regla de publicación de testimonios
  config/
    site.ts                 Nombre, contacto, WhatsApp, redes, cobertura
    navigation.ts           Menú, enlaces legales y CTA principal
    media.ts                RUTAS DE FOTOS Y VIDEOS
  data/                     CONTENIDO EDITABLE (áreas, servicios, equipo, FAQ, testimonios, firma)
  hooks/                    useActiveSection
  lib/                      SEO, WhatsApp, utilidades
  types/                    Tipos de contenido
public/
  images/  images/equipo/  videos/  brand/  icons/
```

## 8. Arquitectura general

- **Server Components por defecto.** Solo son de cliente las piezas interactivas: header, explorador de áreas, pestañas de servicios, acordeón, formulario, mapa, accesos flotantes y animaciones.
- **El contenido está separado de la presentación.** Los textos viven en `src/data` y `src/config`, y los componentes solo los dibujan.
- **Todo se genera estáticamente.** Las 22 rutas se prerenderizan en el build, incluida cada área en `/areas/[slug]`.
- **El JavaScript del cliente se mantiene al mínimo.** Motion se carga con `LazyMotion`, el panel del asistente se descarga solo al abrirlo, y YouTube y Google Maps se cargan solo cuando la persona los activa.
- **Las animaciones del Hero son CSS puras.** No esperan a la hidratación, así que no retrasan el LCP. Con `prefers-reduced-motion` todo el movimiento se desactiva.

## 9. Componentes principales

| Componente | Descripción |
| --- | --- |
| `Hero` | Composición cinematográfica con titular revelado por máscara tipográfica. Usa `images.hero` cuando existe |
| `Philosophy` | Manifiesto, video institucional, misión/visión con líneas doradas animadas y valores |
| `Team` | Video del equipo y perfiles (`data/team.ts`) |
| `PracticeAreaExplorer` | Índice interactivo en escritorio y lista de enlaces en móvil |
| `ServicesExplorer` | Pestañas accesibles (flechas, Inicio/Fin) que responden 4 preguntas por servicio |
| `Testimonials` | Testimonios anonimizados con regla de autorización |
| `Process` | Línea de tiempo horizontal o vertical (`data/firm.ts → processSteps`) |
| `FaqAccordion` | Acordeón accesible con datos estructurados `FAQPage` |
| `ContactForm` | Formulario con validación, estados de carga y error, confirmación y antispam |
| `ContactInfo` + `MapFacade` | Canales de contacto y mapa que se carga bajo demanda |
| `VideoSlot` / `ImageSlot` | Espacios para medios con la proporción final; muestran un placeholder elegante si no hay recurso |
| `ContentFlag` | Marca visible para el contenido pendiente de aprobación |

## 10. Cómo modificar los textos

| Qué | Dónde |
| --- | --- |
| Titular y subtítulo del Hero | `src/components/sections/hero.tsx` (constante `headline`) |
| Quiénes somos, misión, visión, valores, proceso | `src/data/firm.ts` |
| Preguntas frecuentes | `src/data/faq.ts` |
| Datos de contacto, redes, horario | `src/config/site.ts` |
| Menú y CTA principal | `src/config/navigation.ts` |
| Títulos y descripciones SEO | `export const metadata` de cada `page.tsx` |

Cada bloque tiene un campo `status`:
- `"verificado"`: el contenido viene del sitio anterior o lo confirmó la firma.
- `"borrador"`: es un texto sugerido que falta aprobar.
- `"por-confirmar"`: falta un dato.

Cuando la firma apruebe un texto, cambie su estado a `"verificado"`.

## 11. Cómo agregar servicios y áreas jurídicas

**Área nueva:** agregue un objeto a `src/data/practice-areas.ts`:

```ts
{
  slug: "derecho-penal",            // URL: /areas/derecho-penal
  name: "Derecho Penal",
  summary: "Frase breve para listados.",
  description: "Explicación en lenguaje sencillo.",
  services: ["Trámite 1", "Trámite 2"],
  image: { src: "/images/areas/penal.jpg", alt: "Descripción de la imagen" },
  status: "verificado",
}
```

La página de detalle, el sitemap, el menú del footer, el formulario y el asistente se actualizan solos.

**Servicio nuevo:** agregue un objeto a `src/data/services.ts` con `problem`, `whatItIs`, `howWeHelp`, `howToStart` y un video (`createVideoAsset(...)`).

> Solo publique áreas y servicios que la firma confirme.

## 12. Cómo agregar abogados y profesionales

Edite `src/data/team.ts`. Reemplace los perfiles provisionales por perfiles reales con `isPlaceholder: false`:

```ts
{
  id: "nombre-apellido",
  name: "Nombre Apellido",
  role: "Abogado(a) socio(a)",
  bio: "Perfil profesional breve.",
  education: ["Abogado(a), Universidad …", "Especialista en …"],
  specialties: ["Derecho de Familia"],   // solo especialidades verificadas
  photo: { src: "/images/equipo/nombre-apellido.jpg", alt: "Nombre Apellido, abogado(a)" },
  isPlaceholder: false,
}
```

Los perfiles provisionales se ocultan solos cuando `NEXT_PUBLIC_SHOW_CONTENT_FLAGS=false`.

## 13. Cómo reemplazar fotografías

1. Guarde la imagen en `public/images/…`, en JPG o WebP de alta calidad. Next.js la optimiza automáticamente.
2. Actualice la ruta en `src/config/media.ts` (Hero y fotos institucionales), `data/team.ts` (retratos) o `data/practice-areas.ts` (áreas).
3. Escriba un `alt` descriptivo.

Proporciones recomendadas:
- Hero: horizontal, mínimo 2400×1600 px. La composición debe dejar aire a la izquierda para el titular.
- Retratos: 4:5, mínimo 800×1000 px.
- Áreas: 4:5.

Para usar imágenes alojadas fuera del sitio, autorice su dominio en `images.remotePatterns` de `next.config.ts`.

Use solo fotografías propias o con licencia que permita uso comercial.

## 14. Cómo incorporar videos

Todos los espacios de video están en `src/config/media.ts` (`videos`) y en cada servicio de `src/data/services.ts`. Cada uno admite:

- `youtubeId`: el ID de YouTube (recomendado). Se carga con una fachada ligera desde `youtube-nocookie.com` solo al pulsar reproducir.
- `file`: ruta a un archivo en `public/videos/` (mp4/webm). Se sirve con `preload="none"`.
- `poster`: imagen de portada opcional.

Espacios disponibles: presentación de la firma, misión y visión (4:5), equipo, áreas, testimonios (9:16) y un video por cada servicio.

> No publique testimonios en video sin la autorización expresa y escrita del cliente.

## 15. Cómo configurar WhatsApp Business

1. Defina `NEXT_PUBLIC_WHATSAPP_NUMBER` con el número de la cuenta Business, solo dígitos y con indicativo (ej. `573014321991`).
2. Con el número configurado, todos los botones usan `https://wa.me/<número>?text=<mensaje>`, con mensajes contextuales. Por ejemplo, desde una página de área: "quisiera orientación sobre Derecho de Familia".
3. Sin número, se usa el enlace corto del sitio anterior (`wa.me/message/J4WBP32UFNY6F1`). Ese enlace no admite texto prellenado.

La lógica está en `src/lib/whatsapp.ts`.

## 16. Cómo conectar el asistente con IA

Hoy el asistente funciona en **modo guiado**: responde solo con contenido aprobado del sitio (FAQ, servicios y proceso), pregunta el área y el nombre, y deriva a WhatsApp o al formulario. Muestra siempre que **no es un abogado y que sus respuestas no constituyen asesoría jurídica**. No hay ninguna IA conectada ni simulada.

Para conectar un proveedor de IA:

1. Cree una ruta de servidor `src/app/api/chat/route.ts`. Lea la clave (`AI_PROVIDER_API_KEY`) solo en el servidor y aplique límites de uso.
2. Use un *system prompt* con estas reglas obligatorias:
   - No presentarse como abogado ni emitir conceptos jurídicos definitivos.
   - Aclarar que las respuestas son informativas.
   - No inventar normas ni jurisprudencia: responder solo con la base de conocimiento de la firma (`data/faq.ts`, `data/services.ts`, `data/practice-areas.ts` o una base externa).
   - No solicitar documentos ni datos sensibles.
   - Derivar a WhatsApp o al formulario cuando la consulta requiera evaluación profesional.
3. Implemente un proveedor que cumpla la interfaz `ChatProvider` (`src/features/chatbot/types.ts`) y llame a `/api/chat` desde `respond()`.
4. Reemplace `createGuidedProvider()` por ese proveedor en `src/features/chatbot/chat-panel.tsx`. Puede conservar el flujo guiado como respaldo.

**WhatsApp Business API / gestión de solicitudes:** sustituya o complemente `deliverContactRequest` (`src/features/contact/delivery.ts`) o cree un webhook propio. La interfaz no necesita cambios.

## 17. Cómo configurar el formulario

- Campos: nombre, correo, teléfono, ciudad o país, área, descripción, medio de contacto preferido y autorización de tratamiento de datos (Ley 1581 de 2012).
- Validación: el esquema Zod compartido (`features/contact/schema.ts`) se aplica en el navegador y de nuevo en el servidor.
- Antispam:
  - Campo trampa oculto.
  - Tiempo mínimo de llenado (3 s).
  - Límite de 5 envíos cada 10 minutos por IP. El límite vive en memoria; en un entorno serverless con varias instancias conviene Redis o Upstash.
- Envío: la Server Action (`features/contact/actions.ts`) hace POST del JSON a `CONTACT_WEBHOOK_URL`.

Ejemplo del cuerpo enviado:

```json
{
  "fullName": "…", "email": "…", "phone": "…", "city": "…",
  "area": "derecho-civil", "description": "…", "preferredContact": "whatsapp",
  "privacyConsent": true, "receivedAt": "2026-12-14T15:00:00.000Z", "source": "sitio-web"
}
```

Comportamiento según el entorno:
- **Desarrollo sin webhook:** la solicitud se registra en la consola (sin la descripción) y se muestra la confirmación.
- **Producción sin webhook:** el formulario informa que aún no está conectado y ofrece WhatsApp. Nunca finge un envío exitoso.

Herramientas compatibles: n8n, Make, Zapier, el webhook de un CRM (HubSpot, Pipedrive…) o un backend propio que envíe el correo de notificación.

## 18. SEO

Implementado:
- Metadata por página, con plantilla de título.
- Canonical en todas las páginas.
- Open Graph y Twitter Card, con imagen OG generada (`app/opengraph-image.tsx`).
- `sitemap.xml` y `robots.txt` dinámicos. Mientras `NEXT_PUBLIC_ALLOW_INDEXING` no sea `true`, `robots.txt` bloquea el rastreo y todas las páginas llevan `noindex, nofollow`.
- Datos estructurados Schema.org:
  - `LegalService` con dirección en Popayán, teléfonos, redes y catálogo de áreas.
  - `BreadcrumbList` en páginas internas.
  - `FAQPage` con las respuestas verificadas.
- Jerarquía de encabezados (un solo `h1` por página), URLs semánticas en español y enlaces internos entre áreas.

SEO local: mantenga la misma dirección (NAP) aquí y en Google Business Profile, y registre el sitio en Google Search Console con el dominio definitivo.

Resultados de Lighthouse sobre el build de producción (servidor local, con indexación habilitada; en modo revisión la categoría SEO baja a propósito por el `noindex`):

| | Performance | Accesibilidad | Buenas prácticas | SEO |
| --- | --- | --- | --- | --- |
| Escritorio | 100 | 100 | 100 | 100 |
| Móvil (4G simulado) | 90 | 100 | 100 | 100 |

## 19. Compilación y despliegue

```bash
npm run build
npm start
```

- **Vercel** (recomendado): importe el repositorio, configure las variables de entorno y despliegue.
- **Servidor propio / Docker:** Node.js 20.9+, ejecutando `npm run build && npm start` detrás de un proxy con HTTPS.

Cache Components requiere el runtime de Node.js. No configure `runtime = "edge"`.

Lista de verificación antes del lanzamiento:
1. Definir `NEXT_PUBLIC_SITE_URL` con el dominio final.
2. Configurar `CONTACT_WEBHOOK_URL` y probar un envío real.
3. Configurar `NEXT_PUBLIC_WHATSAPP_NUMBER`.
4. Aprobar los textos y las políticas legales, y luego poner `NEXT_PUBLIC_SHOW_CONTENT_FLAGS=false`.
5. Poner `NEXT_PUBLIC_ALLOW_INDEXING=true` **solo** en el despliegue definitivo con el dominio real.

**Versión de revisión para el cliente (Vercel):** importe el repositorio en vercel.com sin definir `NEXT_PUBLIC_ALLOW_INDEXING`. El sitio queda público para quien tenga el enlace, pero no se indexa. Las marcas de contenido pendiente siguen visibles y el formulario indica que aún no está conectado.

## 20. Seguridad y privacidad

- Cabeceras de seguridad configuradas en `next.config.ts`: HSTS, `nosniff`, `X-Frame-Options`, `Referrer-Policy` y `Permissions-Policy`. También se oculta la cabecera `X-Powered-By`.
- El formulario no pide documentos ni datos sensibles, y advierte que no se incluyan.
- Toda la validación se repite en el servidor, y los datos solo salen hacia el webhook configurado.
- Google Maps y YouTube se cargan solo si la persona los activa, así que no hay cookies de terceros por defecto.
- Los datos estructurados se escapan para evitar inyección de HTML.
- Las políticas de privacidad y de tratamiento de datos son **estructuras base editables**, no textos jurídicos definitivos. Deben ser revisadas y aprobadas por la firma. Los campos pendientes aparecen resaltados entre corchetes.

## 21. Funcionalidades pendientes de integración

| Pendiente | Qué se necesita |
| --- | --- |
| Envío real del formulario | URL del webhook, CRM o servicio de correo |
| Número de WhatsApp Business | Número para mensajes prellenados |
| Fotografías institucionales y retratos | Archivos con licencia o propios |
| Videos (firma, misión/visión, equipo, áreas, servicios, testimonios) | IDs de YouTube o archivos |
| Perfiles del equipo | Nombres, cargos, formación y especialidades verificadas |
| Misión, visión y valores | Aprobación de los borradores |
| Descripciones de áreas y servicios | Aprobación; servicios específicos de las áreas laboral, comercial, administrativa y pública |
| Horario de atención | Dato de la firma |
| Tiempo de respuesta (FAQ) | Dato de la firma |
| Testimonios | Autorización expresa de cada cliente (`publicationAuthorized: true`) |
| Política de datos y aviso de privacidad | NIT, responsable, plazos, vigencia y aprobación jurídica |
| Logotipo vectorial | Archivo SVG en `public/brand/` (hoy se usa un logotipo tipográfico provisional) |
| Usuario de Instagram | El sitio anterior usa un enlace de invitación |
| Asistente con IA | Proveedor, base de conocimiento y reglas (sección 16) |
| Analítica | Herramienta elegida; actualizar el aviso de privacidad |

### Contenido del sitio anterior que no se publicó

- **FAQ sobre centrales de riesgo y demandas de entidades financieras.** Contienen afirmaciones jurídicas concretas (plazos, resultados) que deben validarse antes de publicarse.
- **"Consulta ¡Gratis!".** El sitio anterior no lo aclara. Confirme si la primera consulta tiene costo antes de anunciarlo.
