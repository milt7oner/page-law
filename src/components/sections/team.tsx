import { videos } from "@/config/media";
import { team } from "@/data/team";
import { Reveal } from "@/components/animations/reveal";
import { ContentFlag } from "@/components/ui/content-flag";
import { ImageSlot } from "@/components/ui/image-slot";
import { SectionHeading } from "@/components/ui/section-heading";
import { VideoSlot } from "@/components/ui/video-slot";
import { siteConfig } from "@/config/site";

export function Team({ index = "02" }: { index?: string }) {
  // Los perfiles provisionales solo se muestran mientras las marcas de contenido estén activas
  const members = team.filter((member) => !member.isPlaceholder || siteConfig.showContentFlags);

  return (
    <section id="equipo" aria-labelledby="equipo-title" className="bg-ink py-24 text-ivory sm:py-32 lg:py-40">
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-7"
            tone="dark"
            index={index}
            eyebrow="Nuestro equipo"
            title={<span id="equipo-title">Personas que escuchan. Profesionales que actúan.</span>}
          />
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.2}>
            <p className="type-body text-muted-dark">
              Abogados y otros profesionales con formación académica sólida y amplia experiencia, que atienden cada caso
              de forma cercana y responsable.
            </p>
          </Reveal>
        </div>

        <Reveal variant="clip" className="mt-16 lg:mt-20">
          <VideoSlot video={videos.team} />
        </Reveal>

        {members.length > 0 && (
          <ul className="mt-20 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {members.map((member, i) => (
              <Reveal as="li" key={member.id} delay={i * 0.1}>
                {/* Desfase vertical del perfil central para una composición menos rígida */}
                <article className={i % 3 === 1 ? "lg:translate-y-16" : undefined}>
                  <ImageSlot
                    image={member.photo}
                    art="portrait"
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                    className="aspect-[4/5]"
                    placeholderLabel={member.isPlaceholder ? "Fotografía pendiente" : undefined}
                  />
                  <div className="mt-6 flex items-start justify-between gap-4 border-t border-ivory/15 pt-5">
                    <div>
                      <h3 className="type-h3">{member.name}</h3>
                      <p className="type-eyebrow mt-2 text-[0.66rem] text-gold">{member.role}</p>
                    </div>
                    {member.isPlaceholder && <ContentFlag status="por-confirmar" className="shrink-0 text-muted-dark" />}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-dark">{member.bio}</p>
                  {member.education.length > 0 && (
                    <ul className="mt-4 space-y-1 text-sm text-ivory/80">
                      {member.education.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {member.specialties.length > 0 && (
                    <p className="mt-4 text-xs uppercase tracking-[0.14em] text-gold-soft">{member.specialties.join(" · ")}</p>
                  )}
                </article>
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
