import { primaryCta } from "@/config/navigation";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "@/components/animations/reveal";
import { ButtonLink, ExternalButton } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/social-icons";

/** Cierre de alto impacto: tipografía monumental sobre negro, con un único detalle dorado. */
export function FinalCta() {
  return (
    <section aria-labelledby="cta-final-title" className="relative overflow-hidden bg-ink py-28 text-ivory sm:py-36 lg:py-48">
      <svg aria-hidden className="absolute -right-24 bottom-0 h-[110%] opacity-40 lg:right-[8%]" viewBox="0 0 400 700" fill="none">
        <path d="M60 700V260a140 140 0 0 1 280 0v440" stroke="#b99a5b" strokeWidth="0.8" />
      </svg>
      <div className="container-site relative">
        <Reveal variant="line" className="h-px w-24 bg-gold" />
        <Reveal delay={0.1}>
          <h2 id="cta-final-title" className="type-display mt-10 max-w-4xl">
            Su caso merece <em className="italic text-gold-soft">ser escuchado.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="type-lead mt-8 max-w-xl text-ivory/70">
            Cuéntenos qué está pasando. Le orientaremos sobre los pasos a seguir, en Colombia o desde el exterior.
          </p>
        </Reveal>
        <Reveal delay={0.3} className="mt-12 flex flex-col gap-4 sm:flex-row">
          <ButtonLink href={primaryCta.href} tone="dark">
            {primaryCta.label}
          </ButtonLink>
          <ExternalButton href={buildWhatsAppUrl()} tone="dark" variant="outline">
            <WhatsAppIcon className="size-4 text-gold" />
            Converse con nuestro equipo
          </ExternalButton>
        </Reveal>
      </div>
    </section>
  );
}
