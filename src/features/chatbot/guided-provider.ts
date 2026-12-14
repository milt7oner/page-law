import { faq } from "@/data/faq";
import { processSteps } from "@/data/firm";
import { practiceAreas } from "@/data/practice-areas";
import { services } from "@/data/services";
import { primaryCta } from "@/config/navigation";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { ChatAction, ChatOption, ChatProvider, ChatReply } from "./types";

/**
 * Proveedor guiado (sin IA): responde únicamente con el contenido aprobado del sitio
 * (FAQ, servicios, proceso). No interpreta texto libre ni emite conceptos jurídicos.
 * Es el modo activo mientras no se conecte un proveedor de IA (ver README).
 */

const DISCLAIMER =
  "Soy un asistente informativo, no un abogado. Mis respuestas no constituyen asesoría jurídica: cada situación requiere la evaluación de un profesional.";

const menu: ChatOption[] = [
  { id: "menu:faq", label: "Tengo una pregunta frecuente" },
  { id: "menu:services", label: "¿Qué servicios ofrecen?" },
  { id: "menu:process", label: "¿Cómo es el proceso?" },
  { id: "menu:case", label: "Quiero que revisen mi caso" },
];

const backOption: ChatOption = { id: "menu:start", label: "Volver al inicio" };

const contactActions = (message?: string): ChatAction[] => [
  { type: "whatsapp", label: "Continuar por WhatsApp", href: buildWhatsAppUrl(message) },
  { type: "link", label: primaryCta.label, href: primaryCta.href },
];

export function createGuidedProvider(): ChatProvider {
  // Datos básicos recogidos durante la conversación (solo en memoria del navegador)
  let selectedArea: string | null = null;
  let awaitingName = false;

  const reply = (content: string, extra: Partial<ChatReply["messages"][number]> = {}, rest: Partial<ChatReply> = {}): ChatReply => ({
    messages: [{ content, ...extra }],
    ...rest,
  });

  return {
    label: "Asistente de orientación",

    start() {
      return {
        messages: [
          { content: `Bienvenido a Cuénteme su Caso. ${DISCLAIMER}` },
          { content: "¿En qué puedo orientarle?", options: menu },
        ],
      };
    },

    async respond(input) {
      if (input.kind === "text") {
        if (!awaitingName) {
          return reply("Por ahora solo puedo responder con las opciones disponibles. Para una consulta detallada, hable con nuestro equipo.", {
            options: menu,
            actions: contactActions(),
          });
        }
        awaitingName = false;
        const name = input.value.trim().slice(0, 80);
        const area = selectedArea ?? "una consulta general";
        const message = `Hola, mi nombre es ${name}. Quisiera orientación sobre ${area}.`;
        return reply(
          `Gracias, ${name}. Puede continuar con nuestro equipo por WhatsApp o enviar su caso mediante el formulario. Por favor, no comparta documentos ni datos sensibles en este chat.`,
          { actions: contactActions(message), options: [backOption] },
        );
      }

      const [group, value] = input.id.split(":");

      if (group === "menu") {
        if (value === "start") return reply("¿En qué más puedo orientarle?", { options: menu });
        if (value === "faq") {
          return reply("Estas son las preguntas más frecuentes:", {
            options: [...faq.map((item) => ({ id: `faq:${item.id}`, label: item.question })), backOption],
          });
        }
        if (value === "services") {
          return reply("Estos son nuestros servicios. Elija uno para conocerlo:", {
            options: [...services.map((service) => ({ id: `service:${service.slug}`, label: service.name })), backOption],
          });
        }
        if (value === "process") {
          const steps = processSteps.map((step, index) => `${index + 1}. ${step.title}`).join("\n");
          return reply(`Así trabajamos:\n${steps}`, { options: [{ id: "menu:case", label: "Quiero iniciar" }, backOption] });
        }
        if (value === "case") {
          return reply("¿Con qué área se relaciona su consulta?", {
            options: [
              ...practiceAreas.map((area) => ({ id: `area:${area.slug}`, label: area.name })),
              { id: "area:no-se", label: "No estoy seguro" },
            ],
          });
        }
      }

      if (group === "faq") {
        const item = faq.find((entry) => entry.id === value);
        if (item) return reply(item.answer, { options: [{ id: "menu:faq", label: "Otra pregunta" }, backOption] });
      }

      if (group === "service") {
        const service = services.find((entry) => entry.slug === value);
        if (service) {
          return reply(`${service.whatItIs}\n\n${service.howToStart}`, {
            actions: [{ type: "link", label: "Ver el servicio", href: `/servicios#${service.slug}` }],
            options: [{ id: "menu:case", label: "Quiero que revisen mi caso" }, backOption],
          });
        }
      }

      if (group === "area") {
        selectedArea = practiceAreas.find((area) => area.slug === value)?.name ?? null;
        awaitingName = true;
        return reply("Perfecto. ¿Cómo podemos llamarle?", {}, { expectsText: true, textPlaceholder: "Su nombre" });
      }

      return reply("¿En qué puedo orientarle?", { options: menu });
    },
  };
}
