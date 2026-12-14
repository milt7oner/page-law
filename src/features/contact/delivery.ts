import type { ContactFormValues } from "./schema";

export type ContactRequest = Omit<ContactFormValues, "website" | "startedAt"> & {
  receivedAt: string;
  source: "sitio-web";
};

export type DeliveryOutcome = "delivered" | "not-configured" | "failed";

/**
 * Punto único de integración del formulario.
 * Envía la solicitud como JSON a CONTACT_WEBHOOK_URL (n8n, Make, Zapier, un CRM o un backend propio).
 * Para otro destino (correo transaccional, base de datos), reemplace solo esta función.
 */
export async function deliverContactRequest(request: ContactRequest): Promise<DeliveryOutcome> {
  const url = process.env.CONTACT_WEBHOOK_URL;

  if (!url) {
    if (process.env.NODE_ENV !== "production") {
      // En desarrollo se registra en consola para poder probar el flujo completo
      console.info("[contacto] Webhook no configurado. Solicitud recibida:", { ...request, description: "(omitida)" });
      return "delivered";
    }
    return "not-configured";
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.CONTACT_WEBHOOK_SECRET && { Authorization: `Bearer ${process.env.CONTACT_WEBHOOK_SECRET}` }),
      },
      body: JSON.stringify(request),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error(`[contacto] El webhook respondió ${response.status}`);
      return "failed";
    }
    return "delivered";
  } catch (error) {
    console.error("[contacto] Error al enviar la solicitud", error);
    return "failed";
  }
}
