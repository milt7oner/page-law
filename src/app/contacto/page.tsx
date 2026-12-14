import { buildMetadata } from "@/lib/seo";
import { ContactFormSection } from "@/components/sections/contact-form-section";
import { ContactInfo } from "@/components/sections/contact-info";
import { Faq } from "@/components/sections/faq";
import { PageHero } from "@/components/sections/page-hero";

export const metadata = buildMetadata({
  title: "Contacto",
  description:
    "Cuéntenos su caso. Oficina en Carrera 10 # 5-33, Centro Histórico de Popayán, Cauca. Atención presencial, por teléfono, WhatsApp, correo y videollamada.",
  path: "/contacto",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title="Cuéntenos su caso."
        intro="Elija el canal que le resulte más cómodo. Le responderemos y le indicaremos los pasos a seguir según su necesidad."
        breadcrumbs={[{ name: "Contacto", path: "/contacto" }]}
      />
      <ContactFormSection index="01" id="formulario" />
      <ContactInfo index="02" />
      <Faq index="03" />
    </>
  );
}
