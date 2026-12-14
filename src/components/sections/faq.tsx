import { faq } from "@/data/faq";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { JsonLd } from "@/components/ui/json-ld";
import { SectionHeading } from "@/components/ui/section-heading";
import { FaqAccordion } from "./faq-accordion";

export function Faq({ index = "07" }: { index?: string }) {
  // Datos estructurados FAQPage solo con respuestas verificadas
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq
      .filter((item) => item.status === "verificado")
      .map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
  };

  return (
    <section id="preguntas" aria-labelledby="preguntas-title" className="bg-paper py-24 sm:py-32 lg:py-40">
      <JsonLd data={faqJsonLd} />
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading index={index} eyebrow="Preguntas frecuentes" title={<span id="preguntas-title">Resolvamos sus dudas.</span>} />
            <div className="mt-10 border-l border-gold pl-5 text-sm leading-relaxed text-muted">
              <p>¿No encuentra su pregunta?</p>
              <p className="mt-2">
                <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="link-underline font-semibold text-ink">
                  Escríbanos por WhatsApp
                </a>{" "}
                o llámenos al{" "}
                <a href={`tel:${siteConfig.contact.phones[0].tel}`} className="link-underline font-semibold whitespace-nowrap text-ink">
                  {siteConfig.contact.phones[0].display}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <FaqAccordion items={faq} />
        </div>
      </div>
    </section>
  );
}
