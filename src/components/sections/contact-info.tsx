import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { fullAddress, siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "@/components/animations/reveal";
import { ContentFlag } from "@/components/ui/content-flag";
import { SectionHeading } from "@/components/ui/section-heading";
import { WhatsAppIcon, socialIconMap } from "@/components/ui/social-icons";
import { MapFacade } from "./map-facade";

function Channel({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-5 border-t border-ink/12 py-6">
      <span className="mt-1 text-gold-deep">{icon}</span>
      <div className="min-w-0">
        <p className="type-eyebrow text-[0.64rem] text-muted">{label}</p>
        <div className="mt-2 text-lg">{children}</div>
      </div>
    </div>
  );
}

const iconProps = { className: "size-5", strokeWidth: 1.25, "aria-hidden": true } as const;

export function ContactInfo({ index = "09", as = "h2" }: { index?: string; as?: "h1" | "h2" }) {
  const { contact } = siteConfig;
  return (
    <section id="contacto" aria-labelledby="contacto-title" className="bg-ivory py-24 sm:py-32 lg:py-40">
      <div className="container-site">
        <SectionHeading
          as={as}
          index={index}
          eyebrow="Contacto"
          title={<span id="contacto-title">Visítenos o escríbanos. Estamos para escucharle.</span>}
        />

        <div className="mt-16 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <Channel icon={<Phone {...iconProps} />} label="Teléfonos">
              {contact.phones.map((phone) => (
                <a key={phone.tel} href={`tel:${phone.tel}`} className="link-underline block w-fit">
                  {phone.display}
                </a>
              ))}
            </Channel>
            <Channel icon={<WhatsAppIcon className="size-5" />} label="WhatsApp Business">
              <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="link-underline">
                Escribir un mensaje
              </a>
            </Channel>
            <Channel icon={<Mail {...iconProps} />} label="Correo electrónico">
              <a href={`mailto:${contact.email}`} className="link-underline break-all">
                {contact.email}
              </a>
            </Channel>
            <Channel icon={<MapPin {...iconProps} />} label="Oficina">
              <address className="not-italic">
                {contact.address.street}
                <br />
                {contact.address.neighborhood}, {contact.address.city} – {contact.address.region}
              </address>
            </Channel>
            <Channel icon={<Clock {...iconProps} />} label="Horario de atención">
              {contact.hours ?? (
                <span className="flex flex-wrap items-center gap-3 text-base text-muted">
                  Consulte disponibilidad por WhatsApp
                  <ContentFlag status="por-confirmar" label="Horario por confirmar" />
                </span>
              )}
            </Channel>
            <div className="flex items-center gap-3 border-t border-ink/12 pt-6">
              {siteConfig.social.map((social) => {
                const Icon = socialIconMap[social.label];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (abre en una nueva pestaña)`}
                    className="grid size-11 place-items-center border border-ink/15 transition-colors hover:border-gold-deep hover:text-gold-deep"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                );
              })}
            </div>
          </Reveal>

          <Reveal variant="clip" className="lg:col-span-6 lg:col-start-7">
            <MapFacade query={contact.mapsQuery} label={fullAddress} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
