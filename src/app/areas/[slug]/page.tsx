import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { primaryCta } from "@/config/navigation";
import { getPracticeArea, practiceAreas } from "@/data/practice-areas";
import { buildMetadata } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "@/components/animations/reveal";
import { ButtonLink, ExternalButton } from "@/components/ui/button";
import { ContentFlag } from "@/components/ui/content-flag";
import { ImageSlot } from "@/components/ui/image-slot";
import { WhatsAppIcon } from "@/components/ui/social-icons";
import { ContactFormSection } from "@/components/sections/contact-form-section";
import { PageHero } from "@/components/sections/page-hero";

export function generateStaticParams() {
  return practiceAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: PageProps<"/areas/[slug]">) {
  const { slug } = await params;
  const area = getPracticeArea(slug);
  if (!area) return {};
  return buildMetadata({
    title: `${area.name} en Popayán`,
    description: `${area.summary} ${area.description}`.slice(0, 158),
    path: `/areas/${area.slug}`,
  });
}

export default async function PracticeAreaPage({ params }: PageProps<"/areas/[slug]">) {
  const { slug } = await params;
  const area = getPracticeArea(slug);
  if (!area) notFound();

  const position = practiceAreas.findIndex((item) => item.slug === area.slug);
  const previous = practiceAreas[(position - 1 + practiceAreas.length) % practiceAreas.length];
  const next = practiceAreas[(position + 1) % practiceAreas.length];

  return (
    <>
      <PageHero
        eyebrow="Área de práctica"
        title={area.name}
        intro={area.summary}
        breadcrumbs={[
          { name: "Áreas", path: "/areas" },
          { name: area.name, path: `/areas/${area.slug}` },
        ]}
      />

      <section className="bg-ivory py-24 sm:py-32">
        <div className="container-site grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <ContentFlag status={area.status} className="mb-8 text-muted" />
            <Reveal>
              <p className="font-serif text-[clamp(1.6rem,1.3rem+1.2vw,2.4rem)] leading-[1.3]">{area.description}</p>
            </Reveal>

            <div className="mt-16">
              <h2 className="type-eyebrow text-gold-deep">Asuntos en los que le acompañamos</h2>
              {area.services.length > 0 ? (
                <ul className="mt-6 border-t border-ink/12">
                  {area.services.map((service, i) => (
                    <Reveal as="li" key={service} delay={i * 0.05} className="flex items-baseline gap-5 border-b border-ink/12 py-4">
                      <span aria-hidden className="h-px w-4 shrink-0 translate-y-[-4px] bg-gold" />
                      <span className="text-lg">{service}</span>
                    </Reveal>
                  ))}
                </ul>
              ) : (
                <p className="mt-6 flex flex-wrap items-center gap-3 text-muted">
                  Cuéntenos su situación y le indicaremos cómo podemos ayudarle.
                  <ContentFlag status="por-confirmar" label="Servicios específicos por confirmar" />
                </p>
              )}
            </div>

            <div className="mt-14 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
              <ExternalButton
                href={buildWhatsAppUrl(`Hola, quisiera orientación sobre ${area.name}.`)}
                variant="outline"
              >
                <WhatsAppIcon className="size-4 text-gold-deep" />
                Solicite orientación
              </ExternalButton>
            </div>
          </div>

          <Reveal variant="clip" className="lg:col-span-5 lg:col-start-8">
            <ImageSlot
              image={area.image}
              art="columns"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/5]"
              placeholderLabel="Imagen del área · pendiente"
            />
          </Reveal>
        </div>

        <nav aria-label="Otras áreas" className="container-site mt-24">
          <div className="grid gap-4 border-t border-ink/12 pt-8 sm:grid-cols-2">
          <Link href={`/areas/${previous.slug}`} className="group flex items-center gap-4 py-2">
            <ArrowLeft aria-hidden className="size-4 text-gold-deep transition-transform group-hover:-translate-x-1" />
            <span>
              <span className="type-eyebrow block text-[0.62rem] text-muted">Área anterior</span>
              <span className="font-serif text-xl">{previous.name}</span>
            </span>
          </Link>
          <Link href={`/areas/${next.slug}`} className="group flex items-center justify-end gap-4 py-2 text-right">
            <span>
              <span className="type-eyebrow block text-[0.62rem] text-muted">Siguiente área</span>
              <span className="font-serif text-xl">{next.name}</span>
            </span>
            <ArrowRight aria-hidden className="size-4 text-gold-deep transition-transform group-hover:translate-x-1" />
          </Link>
          </div>
        </nav>
      </section>

      <ContactFormSection index="" id="formulario" />
    </>
  );
}
