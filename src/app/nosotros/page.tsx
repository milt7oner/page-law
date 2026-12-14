import { buildMetadata } from "@/lib/seo";
import { FinalCta } from "@/components/sections/final-cta";
import { PageHero } from "@/components/sections/page-hero";
import { Philosophy } from "@/components/sections/philosophy";
import { Process } from "@/components/sections/process";
import { Team } from "@/components/sections/team";
import { Testimonials } from "@/components/sections/testimonials";

export const metadata = buildMetadata({
  title: "La firma",
  description:
    "Conozca Cuénteme su Caso S.A.S., firma de abogados en Popayán: nuestra filosofía, nuestro equipo y la forma en que acompañamos a personas y familias en Colombia y en el exterior.",
  path: "/nosotros",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="La firma"
        title="Escuchar, explicar, acompañar."
        intro="Somos una firma de servicios jurídicos conformada por abogados y otros profesionales, con sede en el Centro Histórico de Popayán y atención en todo el país y para colombianos en el exterior."
        breadcrumbs={[{ name: "La firma", path: "/nosotros" }]}
      />
      <Philosophy index="01" />
      <Team index="02" />
      <Process index="03" />
      <Testimonials index="04" />
      <FinalCta />
    </>
  );
}
