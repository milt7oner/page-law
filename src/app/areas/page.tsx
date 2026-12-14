import { buildMetadata } from "@/lib/seo";
import { FinalCta } from "@/components/sections/final-cta";
import { PageHero } from "@/components/sections/page-hero";
import { PracticeAreas } from "@/components/sections/practice-areas";

export const metadata = buildMetadata({
  title: "Áreas de práctica",
  description:
    "Derecho de familia, civil, laboral, comercial, administrativo y público, asesorías notariales y conciliaciones. Abogados en Popayán con atención en todo Colombia.",
  path: "/areas",
});

export default function AreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Áreas de práctica"
        title="Las áreas en las que le acompañamos."
        intro="Asesoría y representación jurídica integral en derecho colombiano, con atención presencial en Popayán y virtual en todo el país y el exterior."
        breadcrumbs={[{ name: "Áreas", path: "/areas" }]}
      />
      <PracticeAreas index="01" />
      <FinalCta />
    </>
  );
}
