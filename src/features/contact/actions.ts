"use server";

import { headers } from "next/headers";
import { deliverContactRequest } from "./delivery";
import { contactSchema, type ContactFormValues, type ContactSubmissionResult } from "./schema";

const MIN_FILL_TIME_MS = 3000;
const RATE_LIMIT = { max: 5, windowMs: 10 * 60 * 1000 };

/**
 * Límite básico por IP en memoria. Es suficiente para un servidor único;
 * en despliegues serverless con varias instancias conviene un almacén compartido (Redis/Upstash).
 */
const attempts = new Map<string, number[]>();

function isRateLimited(ip: string, now: number): boolean {
  const recent = (attempts.get(ip) ?? []).filter((time) => now - time < RATE_LIMIT.windowMs);
  recent.push(now);
  attempts.set(ip, recent);
  return recent.length > RATE_LIMIT.max;
}

export async function submitContactRequest(input: ContactFormValues): Promise<ContactSubmissionResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof ContactFormValues, string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as keyof ContactFormValues;
      fieldErrors[field] ??= issue.message;
    }
    return { status: "invalid", fieldErrors };
  }

  const { website, startedAt, ...data } = parsed.data;
  const now = Date.now();

  // Los bots suelen llenar el campo oculto o enviar en milisegundos: se responde "éxito" sin procesar
  if (website || now - startedAt < MIN_FILL_TIME_MS) return { status: "success" };

  const requestHeaders = await headers();
  const ip = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ?? requestHeaders.get("x-real-ip") ?? "desconocida";
  if (isRateLimited(ip, now)) return { status: "rate-limited" };

  const outcome = await deliverContactRequest({
    ...data,
    receivedAt: new Date(now).toISOString(),
    source: "sitio-web",
  });

  if (outcome === "delivered") return { status: "success" };
  if (outcome === "not-configured") return { status: "unavailable" };
  return { status: "error" };
}
