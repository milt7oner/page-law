import { primaryCta } from "@/config/navigation";
import { services } from "@/data/services";
import { Reveal } from "@/components/animations/reveal";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { VideoSlot } from "@/components/ui/video-slot";
import { ServicesExplorer } from "./services-explorer";

export function Services({ index = "04" }: { index?: string }) {
  // Los videos se renderizan en el servidor y se entregan al explorador interactivo
  const serviceVideos = Object.fromEntries(
    services.map((service) => [service.slug, <VideoSlot key={service.slug} video={service.video} tone="light" />]),
  );

  return (
    <section id="servicios" aria-labelledby="servicios-title" className="bg-paper py-24 sm:py-32 lg:py-40">
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-7"
            index={index}
            eyebrow="Nuestros servicios"
            title={<span id="servicios-title">Explicado con claridad, sin tecnicismos.</span>}
          />
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.2}>
            <p className="type-body text-muted">
              Antes de tomar una decisión, usted debe entender qué está pasando. Así explicamos cada uno de nuestros
              servicios.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 lg:mt-24">
          <ServicesExplorer services={services} videos={serviceVideos} />
        </div>

        <Reveal className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-ink/12 pt-10 sm:flex-row sm:items-center">
          <p className="font-serif text-2xl">¿No sabe cuál servicio necesita? Nosotros le orientamos.</p>
          <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
