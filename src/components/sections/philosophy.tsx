import { videos } from "@/config/media";
import { about, mission, values, vision } from "@/data/firm";
import { Reveal } from "@/components/animations/reveal";
import { ContentFlag } from "@/components/ui/content-flag";
import { SectionHeading } from "@/components/ui/section-heading";
import { VideoSlot } from "@/components/ui/video-slot";

/** Composición editorial: manifiesto + video, misión/visión separadas por líneas doradas y valores en línea. */
export function Philosophy({ index = "01" }: { index?: string }) {
  return (
    <section id="filosofia" aria-labelledby="filosofia-title" className="bg-ivory py-24 sm:py-32 lg:py-40">
      <div className="container-site">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeading
              index={index}
              eyebrow="Nuestra filosofía"
              title={<span id="filosofia-title">{about.headline}</span>}
            />
            <div className="mt-10 space-y-5 text-muted">
              {about.paragraphs.map((paragraph, i) => (
                <Reveal key={i} delay={0.1 + i * 0.06}>
                  <p className={i === 0 ? "type-lead text-ink" : "type-body"}>{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-28">
            <Reveal variant="clip">
              <VideoSlot video={videos.firm} />
            </Reveal>
            <p className="type-eyebrow mt-5 text-[0.65rem] text-muted">{about.kicker}</p>
          </div>
        </div>

        {/* Misión y visión */}
        <div className="mt-28 grid gap-14 lg:mt-40 lg:grid-cols-12 lg:gap-10">
          <div className="order-2 lg:order-1 lg:col-span-4">
            <Reveal variant="clip">
              <VideoSlot video={videos.missionVision} className="max-w-sm" />
            </Reveal>
          </div>
          <div className="order-1 flex flex-col gap-14 lg:order-2 lg:col-span-7 lg:col-start-6">
            {[mission, vision].map((statement, i) => (
              <article key={statement.title} className="relative pl-8 sm:pl-12">
                <Reveal variant="line" delay={i * 0.15} className="absolute left-0 top-3 h-px w-5 bg-gold sm:w-8" />
                <Reveal delay={i * 0.15}>
                  <div className="flex flex-wrap items-center gap-4">
                    <h3 className="type-eyebrow text-gold-deep">{statement.title}</h3>
                    <ContentFlag status={statement.status} className="text-muted" />
                  </div>
                  <p className="mt-5 font-serif text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] leading-[1.25]">{statement.text}</p>
                </Reveal>
              </article>
            ))}
          </div>
        </div>

        {/* Valores */}
        <div className="mt-28 lg:mt-36">
          <Reveal variant="line" className="hairline origin-left text-ink" />
          <div className="flex flex-col gap-8 py-10">
            <div className="flex flex-wrap items-center gap-4">
              <h3 className="type-eyebrow text-gold-deep">Nuestros valores</h3>
              <ContentFlag status={values[0]?.status ?? "verificado"} className="text-muted" />
            </div>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 font-serif text-[clamp(1.4rem,1.1rem+1vw,2rem)] italic">
              {values.map((value, i) => (
                <Reveal as="li" key={value.name} delay={i * 0.07} className="flex items-center gap-6">
                  {i > 0 && <span aria-hidden className="size-1.5 rotate-45 bg-gold" />}
                  {value.name}
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal variant="line" className="hairline origin-left text-ink" />
        </div>
      </div>
    </section>
  );
}
