import { processSteps } from "@/data/firm";
import { Reveal } from "@/components/animations/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { formatIndex } from "@/lib/utils";

/** Línea de tiempo: horizontal en escritorio, vertical en móvil. Los pasos se editan en data/firm.ts. */
export function Process({ index = "06" }: { index?: string }) {
  return (
    <section id="proceso" aria-labelledby="proceso-title" className="bg-ivory py-24 sm:py-32 lg:py-40">
      <div className="container-site">
        <SectionHeading
          index={index}
          eyebrow="Cómo trabajamos"
          title={<span id="proceso-title">Un proceso claro, desde la primera conversación.</span>}
          intro="Sabemos que acudir a un abogado genera incertidumbre. Por eso le explicamos desde el inicio qué va a pasar en cada etapa."
        />

        <div className="relative mt-20 lg:mt-28">
          {/* Línea guía: vertical en móvil, horizontal en escritorio */}
          <Reveal
            variant="fade"
            className="absolute bottom-0 left-[1.4rem] top-0 w-px bg-gold/40 lg:hidden"
          />
          <Reveal variant="line" className="absolute left-0 right-0 top-[1.4rem] hidden h-px bg-gold/50 lg:block" />
          <ol className="relative grid gap-12 lg:grid-cols-5 lg:gap-8">
          {processSteps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={0.15 + i * 0.12} className="relative flex gap-6 lg:flex-col lg:gap-8">
              <span className="relative z-10 grid size-11 shrink-0 place-items-center rounded-full border border-gold bg-ivory font-serif text-lg italic text-gold-deep">
                {formatIndex(i)}
              </span>
              <div className="pt-1.5 lg:pt-0">
                <h3 className="font-serif text-[1.55rem] leading-tight">{step.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{step.description}</p>
              </div>
            </Reveal>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
