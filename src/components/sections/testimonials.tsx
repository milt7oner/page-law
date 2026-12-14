import { videos } from "@/config/media";
import { getVisibleTestimonials } from "@/features/testimonials/get-visible-testimonials";
import { Reveal } from "@/components/animations/reveal";
import { ContentFlag } from "@/components/ui/content-flag";
import { SectionHeading } from "@/components/ui/section-heading";
import { VideoSlot } from "@/components/ui/video-slot";

export function Testimonials({ index = "05" }: { index?: string }) {
  const [featured, ...rest] = getVisibleTestimonials();

  return (
    <section id="experiencia" aria-labelledby="experiencia-title" className="bg-ink-2 py-24 text-ivory sm:py-32 lg:py-40">
      <div className="container-site">
        <SectionHeading
          tone="dark"
          index={index}
          eyebrow="Experiencia"
          title={<span id="experiencia-title">Historias de acompañamiento.</span>}
          intro="Muchos de nuestros clientes viven fuera de Colombia. Estas son algunas de sus palabras, publicadas con respeto absoluto por la confidencialidad: sin nombres completos, documentos ni detalles de sus casos."
        />

        <div className="mt-20 grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            {featured && (
              <Reveal>
                <figure>
                  <span aria-hidden className="block font-serif text-7xl leading-none text-gold">
                    “
                  </span>
                  <blockquote className="-mt-4 font-serif text-[clamp(1.8rem,1.3rem+2vw,3.2rem)] leading-[1.15]">
                    {featured.quote}
                  </blockquote>
                  <figcaption className="mt-8 flex flex-wrap items-center gap-4 text-sm text-muted-dark">
                    <span className="h-px w-8 bg-gold" />
                    <span className="text-ivory">{featured.attribution}</span>
                    <span>{featured.location}</span>
                    {!featured.publicationAuthorized && (
                      <ContentFlag status="por-confirmar" label="Autorización por confirmar" />
                    )}
                  </figcaption>
                </figure>
              </Reveal>
            )}

            {rest.length > 0 && (
              <ul className="mt-20 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((item, i) => (
                  <Reveal as="li" key={item.id} delay={i * 0.1} className="border-t border-ivory/15 pt-6">
                    <figure>
                      <blockquote className="text-[0.95rem] leading-relaxed text-ivory/85">“{item.quote}”</blockquote>
                      <figcaption className="mt-5 text-xs text-muted-dark">
                        <span className="text-ivory">{item.attribution}</span> · {item.location}
                        {!item.publicationAuthorized && (
                          <span className="mt-3 block">
                            <ContentFlag status="por-confirmar" label="Autorización por confirmar" />
                          </span>
                        )}
                      </figcaption>
                    </figure>
                  </Reveal>
                ))}
              </ul>
            )}
          </div>

          <div className="lg:col-span-3 lg:col-start-10">
            <Reveal variant="clip">
              <VideoSlot video={videos.testimonials} className="mx-auto max-w-xs lg:max-w-none" />
            </Reveal>
          </div>
        </div>

        <p className="mt-20 max-w-3xl border-l border-gold/50 pl-5 text-xs leading-relaxed text-muted-dark">
          Cada caso es distinto. Las experiencias compartidas no constituyen una promesa ni garantía de resultados.
          Solo publicamos testimonios con la autorización expresa de cada cliente.
        </p>
      </div>
    </section>
  );
}
