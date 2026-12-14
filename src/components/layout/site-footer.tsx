import Link from "next/link";
import { legalNavigation, mainNavigation } from "@/config/navigation";
import { fullAddress, siteConfig } from "@/config/site";
import { practiceAreas } from "@/data/practice-areas";
import { socialIconMap } from "@/components/ui/social-icons";
import { Logo } from "./logo";

// El año se fija al generar la página (se actualiza en cada build o revalidación)
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="type-eyebrow text-gold">{title}</h2>
      <div className="mt-6">{children}</div>
    </div>
  );
}

export function SiteFooter() {
  const { contact } = siteConfig;
  return (
    <footer className="bg-ink pb-28 pt-20 text-ivory sm:pb-16">
      <div className="container-site">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-8 max-w-sm text-sm leading-relaxed text-muted-dark">
              Firma de servicios jurídicos en Popayán, Cauca. Asesoría y representación en derecho colombiano para
              personas y familias en todo el país y colombianos en el exterior.
            </p>
            <ul className="mt-8 flex gap-3">
              {siteConfig.social.map((social) => {
                const Icon = socialIconMap[social.label];
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} (abre en una nueva pestaña)`}
                      className="grid size-11 place-items-center border border-ivory/15 transition-colors hover:border-gold hover:text-gold-soft"
                    >
                      <Icon className="size-[18px]" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="grid gap-12 sm:grid-cols-[1fr_1fr_1.35fr] lg:col-span-8">
            <FooterColumn title="Navegación">
              <ul className="space-y-3 text-sm">
                {mainNavigation.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="link-underline text-ivory/75 hover:text-ivory">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </FooterColumn>
            <FooterColumn title="Áreas">
              <ul className="space-y-3 text-sm">
                {practiceAreas.map((area) => (
                  <li key={area.slug}>
                    <Link href={`/areas/${area.slug}`} className="link-underline text-ivory/75 hover:text-ivory">
                      {area.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </FooterColumn>
            <FooterColumn title="Contacto">
              <address className="space-y-3 text-sm not-italic text-ivory/75">
                <p>{fullAddress}</p>
                {contact.phones.map((phone) => (
                  <p key={phone.tel}>
                    <a href={`tel:${phone.tel}`} className="link-underline hover:text-ivory">
                      {phone.display}
                    </a>
                  </p>
                ))}
                <p>
                  <a href={`mailto:${contact.email}`} className="link-underline [overflow-wrap:anywhere] hover:text-ivory">
                    {contact.email}
                  </a>
                </p>
              </address>
            </FooterColumn>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-ivory/10 pt-8 text-xs text-muted-dark md:flex-row md:items-center md:justify-between">
          <p>
            © <CopyrightYear /> {siteConfig.legalName}. Todos los derechos reservados.
          </p>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {legalNavigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-underline hover:text-ivory">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-muted-dark">
          La información de este sitio es de carácter general y no constituye asesoría jurídica. Cada caso requiere
          la evaluación de un profesional. Los resultados de casos anteriores no garantizan resultados similares.
        </p>
      </div>
    </footer>
  );
}
