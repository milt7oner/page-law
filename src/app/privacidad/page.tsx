import Link from "next/link";
import { fullAddress, siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { LegalDocument, Pending, type LegalSection } from "@/components/sections/legal-document";
import { PageHero } from "@/components/sections/page-hero";

export const metadata = buildMetadata({
  title: "Aviso de privacidad",
  description: "Aviso de privacidad de Cuénteme su Caso S.A.S. sobre el tratamiento de los datos personales recolectados en este sitio.",
  path: "/privacidad",
});

/* ESTRUCTURA BASE del aviso de privacidad — pendiente de revisión y aprobación por la firma. */
const sections: LegalSection[] = [
  {
    title: "Responsable",
    body: (
      <p>
        {siteConfig.legalName}, NIT <Pending>por completar</Pending>, ubicada en {fullAddress}. Contacto:{" "}
        {siteConfig.contact.email}.
      </p>
    ),
  },
  {
    title: "Tratamiento y finalidad",
    body: (
      <p>
        Los datos que usted suministra en el formulario «Cuéntenos su caso», por WhatsApp o por otros canales se usarán
        para responder su consulta, evaluar su caso y, si usted lo decide, prestarle servicios jurídicos.
      </p>
    ),
  },
  {
    title: "Derechos del titular",
    body: (
      <p>
        Usted puede conocer, actualizar, rectificar y solicitar la supresión de sus datos, así como revocar la
        autorización otorgada, en los términos de la Ley 1581 de 2012.
      </p>
    ),
  },
  {
    title: "Política de tratamiento",
    body: (
      <p>
        Puede consultar la política completa en{" "}
        <Link href="/tratamiento-de-datos" className="text-ink underline decoration-gold underline-offset-4">
          Política de tratamiento de datos personales
        </Link>
        .
      </p>
    ),
  },
  {
    title: "Cookies y servicios de terceros",
    body: (
      <p>
        Este sitio no usa cookies de publicidad. Los mapas y videos de terceros (Google Maps, YouTube) solo se cargan
        cuando usted los activa. <Pending>Actualizar si se incorporan herramientas de analítica.</Pending>
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Protección de datos"
        title="Aviso de privacidad"
        breadcrumbs={[{ name: "Aviso de privacidad", path: "/privacidad" }]}
      />
      <LegalDocument sections={sections} updatedAt={null} />
    </>
  );
}
