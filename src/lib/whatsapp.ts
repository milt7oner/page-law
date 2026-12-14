import { siteConfig } from "@/config/site";

/**
 * Construye el enlace de WhatsApp Business.
 * El enlace corto `wa.me/message/...` no admite texto prellenado, por eso el mensaje
 * solo se incluye cuando hay un número configurado en NEXT_PUBLIC_WHATSAPP_NUMBER.
 */
export function buildWhatsAppUrl(message: string = siteConfig.whatsapp.defaultMessage): string {
  const { number, fallbackLink } = siteConfig.whatsapp;
  if (!number) return fallbackLink;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const whatsappSupportsPrefill = Boolean(siteConfig.whatsapp.number);
