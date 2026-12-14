import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { ContactForm } from "@/features/contact/contact-form";
import { Reveal } from "@/components/animations/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const nextSteps = [
  { title: "Leemos su caso", text: "Un integrante del equipo revisa su solicitud con atención y reserva." },
  { title: "Le contactamos", text: "Nos comunicamos por el medio que usted eligió para conocer más detalles." },
  { title: "Le orientamos", text: "Le explicamos sus alternativas y, si lo desea, el valor del acompañamiento." },
];

export function ContactFormSection({ index = "08", id = "cuentenos" }: { index?: string; id?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative bg-ink py-24 text-ivory sm:py-32 lg:py-40">
      <div className="container-site grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading
            tone="dark"
            index={index}
            eyebrow="Cuéntenos su caso"
            title={<span id={`${id}-title`}>Lo primero es escucharle.</span>}
            intro="Complete este breve formulario. No necesita conocer términos jurídicos: cuéntenos con sus palabras qué está pasando."
          />

          <div className="mt-14">
            <h3 className="type-eyebrow text-gold">¿Qué ocurre después?</h3>
            <ol className="mt-6 space-y-6">
              {nextSteps.map((step, i) => (
                <Reveal as="li" key={step.title} delay={i * 0.1} className="flex gap-5 border-t border-ivory/10 pt-6">
                  <span className="type-index text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="font-serif text-xl">{step.title}</p>
                    <p className="mt-1 text-sm text-muted-dark">{step.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>

          <p className="mt-12 flex gap-3 text-xs leading-relaxed text-muted-dark">
            <ShieldCheck aria-hidden className="size-5 shrink-0 text-gold" strokeWidth={1.25} />
            <span>
              Sus datos se tratan de forma confidencial y solo para responder su solicitud, según la{" "}
              <Link href="/tratamiento-de-datos" className="text-ivory underline decoration-gold underline-offset-4">
                Política de tratamiento de datos
              </Link>
              . No envíe documentos por este medio.
            </span>
          </p>
        </div>

        <Reveal className="lg:col-span-7 lg:col-start-6" delay={0.1}>
          <div className="relative bg-ivory p-6 text-ink sm:p-10 lg:p-14">
            <span aria-hidden className="absolute left-0 top-0 h-px w-24 bg-gold" />
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
