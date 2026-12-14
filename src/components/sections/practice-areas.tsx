import { videos } from "@/config/media";
import { practiceAreas } from "@/data/practice-areas";
import { Reveal } from "@/components/animations/reveal";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { VideoSlot } from "@/components/ui/video-slot";
import { PracticeAreaExplorer } from "./practice-area-explorer";

export function PracticeAreas({ index = "03", showVideo = true }: { index?: string; showVideo?: boolean }) {
  return (
    <section id="areas" aria-labelledby="areas-title" className="bg-ivory py-24 sm:py-32 lg:py-40">
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-7"
            index={index}
            eyebrow="Áreas de práctica"
            title={<span id="areas-title">Asesoría y representación jurídica integral.</span>}
          />
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.2}>
            <p className="type-body text-muted">
              Explore las áreas en las que acompañamos a personas, familias y empresas. Si no sabe en cuál encaja su
              situación, cuéntenos su caso y le orientamos.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 lg:mt-24">
          <PracticeAreaExplorer areas={practiceAreas} />
        </div>

        {showVideo && (
          <div className="mt-24 grid gap-10 lg:mt-32 lg:grid-cols-12 lg:items-center">
            <Reveal variant="clip" className="lg:col-span-7">
              <VideoSlot video={videos.areas} tone="light" />
            </Reveal>
            <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.15}>
              <p className="font-serif text-[clamp(1.5rem,1.2rem+1vw,2.1rem)] leading-snug">
                Cada área tiene sus propias reglas. Nuestro trabajo es explicárselas con claridad.
              </p>
              <ButtonLink href="/areas" variant="text" className="mt-6">
                Ver todas las áreas
              </ButtonLink>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}
