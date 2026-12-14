import { ContactFormSection } from "@/components/sections/contact-form-section";
import { ContactInfo } from "@/components/sections/contact-info";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { Hero } from "@/components/sections/hero";
import { Philosophy } from "@/components/sections/philosophy";
import { PracticeAreas } from "@/components/sections/practice-areas";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { Team } from "@/components/sections/team";
import { Testimonials } from "@/components/sections/testimonials";

/**
 * Narrativa de la página de inicio:
 * impacto → quiénes somos → quiénes le atienden → en qué → cómo → pruebas de confianza
 * → proceso → dudas → acción → canales.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Philosophy index="01" />
      <Team index="02" />
      <PracticeAreas index="03" />
      <Services index="04" />
      <Testimonials index="05" />
      <Process index="06" />
      <Faq index="07" />
      <ContactFormSection index="08" />
      <ContactInfo index="09" />
      <FinalCta />
    </>
  );
}
