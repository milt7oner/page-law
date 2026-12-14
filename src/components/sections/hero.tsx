import Image from "next/image";
import { images } from "@/config/media";
import { ButtonLink } from "@/components/ui/button";

/** Titular editable: cada elemento es una línea que se revela con máscara tipográfica. */
const headline: { text: string; accent?: string }[] = [
  { text: "Cuando necesita respuestas," },
  { text: "necesita a alguien que" },
  { text: "", accent: "escuche su caso." },
];

const facts = ["Atención presencial y virtual", "Colombia y colombianos en el exterior", "Centro Histórico de Popayán"];

/**
 * Hero cinematográfico. Las animaciones son CSS puras (no esperan a la hidratación),
 * de modo que el titular —elemento LCP— se pinta de inmediato.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-ivory">
      {/* Fondo: fotografía institucional o composición arquitectónica provisional */}
      <div aria-hidden={!images.hero.src} className="absolute inset-0 -z-10">
        {images.hero.src ? (
          <>
            <Image src={images.hero.src} alt={images.hero.alt} fill priority sizes="100vw" className="object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
          </>
        ) : (
          <>
            <div className="architectural-grid absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
            <div className="absolute -right-[20%] top-[-10%] h-[120%] w-[90%] bg-[radial-gradient(ellipse_at_center,rgb(248_247_244/0.09),transparent_60%)] lg:-right-[5%] lg:w-[60%]" />
            <svg
              className="animate-fade-in absolute bottom-0 right-[-30%] h-[78%] w-auto opacity-70 [animation-delay:400ms] sm:right-[-10%] lg:right-[6%] lg:h-[88%]"
              viewBox="0 0 400 700"
              fill="none"
            >
              <g stroke="#b99a5b" strokeWidth="0.8">
                <path d="M60 700V260a140 140 0 0 1 280 0v440" strokeOpacity="0.55" />
                <path d="M92 700V266a108 108 0 0 1 216 0v434" strokeOpacity="0.25" />
                <path d="M0 700h400" strokeOpacity="0.3" />
              </g>
              <path d="M92 700V266a108 108 0 0 1 216 0v434Z" fill="url(#hero-light)" />
              <defs>
                <linearGradient id="hero-light" x1="200" y1="160" x2="200" y2="700" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#f8f7f4" stopOpacity="0.1" />
                  <stop offset="1" stopColor="#f8f7f4" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </>
        )}
        <span className="animate-draw-y absolute left-5 top-0 h-full w-px origin-top bg-gradient-to-b from-transparent via-gold/50 to-transparent sm:left-8 lg:left-12" />
      </div>

      <div className="container-site flex flex-1 flex-col justify-end pb-14 pt-36 sm:pb-20 lg:pb-24">
        <p className="animate-fade-in type-eyebrow flex items-center gap-4 pl-6 text-gold sm:pl-8 [animation-delay:200ms]">
          <span aria-hidden className="h-px w-8 bg-gold" />
          Abogados en Popayán · Derecho colombiano
        </p>

        <h1 id="hero-title" className="type-display mt-8 max-w-5xl pl-6 sm:pl-8">
          {headline.map((line, index) => (
            <span key={index} className="block overflow-hidden pb-[0.08em]">
              <span className="animate-mask-up block" style={{ animationDelay: `${300 + index * 120}ms` }}>
                {line.text}
                {line.accent && <em className="font-serif italic text-gold-soft">{line.accent}</em>}
              </span>
            </span>
          ))}
        </h1>

        <div className="mt-10 grid gap-10 pl-6 sm:pl-8 lg:grid-cols-12 lg:items-end">
          <p
            className="animate-fade-in type-lead max-w-xl text-ivory/75 lg:col-span-6 [animation-delay:800ms]"
          >
            Somos un equipo jurídico comprometido con brindar orientación y representación legal con responsabilidad,
            experiencia y sentido humano.
          </p>
          <div className="animate-fade-in flex flex-col gap-4 sm:flex-row sm:items-center lg:col-span-6 lg:justify-end [animation-delay:950ms]">
            <ButtonLink href="#cuentenos" tone="dark">
              Cuéntenos su caso
            </ButtonLink>
            <ButtonLink href="#filosofia" tone="dark" variant="outline" icon={false}>
              Conozca nuestra firma
            </ButtonLink>
          </div>
        </div>
      </div>

      <div className="animate-fade-in border-t border-ivory/10 [animation-delay:1200ms]">
        <div className="container-site py-5">
          <ul className="flex flex-wrap gap-x-10 gap-y-2 text-xs tracking-[0.06em] text-ivory/60">
            {facts.map((fact) => (
              <li key={fact} className="flex items-center gap-3">
                <span aria-hidden className="size-1 rotate-45 bg-gold" />
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
