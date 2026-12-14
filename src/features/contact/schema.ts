import { z } from "zod";

export const preferredContactOptions = [
  { value: "whatsapp", label: "WhatsApp" },
  { value: "llamada", label: "Llamada" },
  { value: "correo", label: "Correo" },
] as const;

export const UNSURE_AREA = "no-estoy-seguro";

/**
 * Esquema compartido entre el navegador (validación inmediata) y el servidor (validación definitiva).
 * Solo se piden los datos mínimos para responder; no se solicitan documentos ni datos sensibles.
 */
export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, "Escriba su nombre completo.")
    .max(100, "El nombre es demasiado largo."),
  email: z
    .string()
    .trim()
    .min(1, "Escriba su correo electrónico.")
    .pipe(z.email("Revise el correo; por ejemplo: nombre@correo.com.")),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{7,20}$/, "Escriba un número de teléfono válido, con indicativo si está fuera de Colombia."),
  city: z
    .string()
    .trim()
    .min(2, "Indique su ciudad o país de residencia.")
    .max(80, "El texto es demasiado largo."),
  area: z.string().min(1, "Seleccione un área, o «No estoy seguro»."),
  description: z
    .string()
    .trim()
    .min(20, "Cuéntenos un poco más: al menos 20 caracteres.")
    .max(1500, "Resuma su caso en máximo 1.500 caracteres. Podrá ampliarlo después."),
  preferredContact: z.enum(["whatsapp", "llamada", "correo"], {
    error: "Elija cómo prefiere que le contactemos.",
  }),
  privacyConsent: z.boolean().refine((value) => value, {
    message: "Para responderle necesitamos su autorización para el tratamiento de datos.",
  }),
  // Anti-spam: campo trampa invisible y marca de tiempo de inicio del formulario
  website: z.string().max(200),
  startedAt: z.number(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export type ContactSubmissionResult =
  | { status: "success" }
  | { status: "invalid"; fieldErrors: Partial<Record<keyof ContactFormValues, string>> }
  | { status: "rate-limited" }
  | { status: "unavailable" }
  | { status: "error" };
