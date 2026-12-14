import { services } from "@/data/services";
import { buildMetadata } from "@/lib/seo";
import { formatIndex } from "@/lib/utils";
import { Reveal } from "@/components/animations/reveal";
import { ContentFlag } from "@/components/ui/content-flag";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { PageHero } from "@/components/sections/page-hero";
import { Services } from "@/components/sections/services";

export const metadata = buildMetadata({
  title: "Servicios jurídicos",
  description:
    "Asesoría jurídica, representación mediante poder, trámites notariales, conciliación extrajudicial y atención a colombianos en el exterior, explicados en lenguaje sencillo.",
  path: "/servicios",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Servicios"
        title="Cómo podemos ayudarle."
        intro="Cada servicio explicado en lenguaje sencillo: qué problema resuelve, en qué consiste, cómo le acompañamos y cómo empezar."
        breadcrumbs={[{ name: "Servicios", path: "/servicios" }]}
      />
      <Services index="01" />

      {/* Índice completo, legible sin JavaScript y útil para buscadores y enlaces directos */}
      <section aria-labelledby="detalle-servicios" className="bg-ivory py-24 sm:py-32">
        <div className="container-site">
          <h2 id="detalle-servicios" className="type-h2">
            Todos los servicios, en detalle.
          </h2>
          <div className="mt-16 divide-y divide-ink/12 border-y border-ink/12">
            {services.map((service, i) => (
              <article key={service.slug} id={service.slug} className="grid gap-6 py-12 lg:grid-cols-12 lg:gap-10">
                <Reveal className="lg:col-span-4">
                  <span className="type-index text-gold-deep">{formatIndex(i)}</span>
                  <h3 className="type-h3 mt-3">{service.name}</h3>
                  <ContentFlag status={service.status} className="mt-4 text-muted" />
                </Reveal>
                <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
                  <p className="type-lead">{service.problem}</p>
                  <p className="type-body mt-4 text-muted">{service.whatItIs}</p>
                  <p className="type-body mt-4 text-muted">{service.howWeHelp}</p>
                  <p className="mt-6 border-l border-gold pl-5 text-sm font-medium">{service.howToStart}</p>
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Faq index="02" />
      <FinalCta />
    </>
  );
}
