import { fullAddress, siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { LegalDocument, Pending, type LegalSection } from "@/components/sections/legal-document";
import { PageHero } from "@/components/sections/page-hero";

export const metadata = buildMetadata({
  title: "Política de tratamiento de datos personales",
  description: "Política de tratamiento de datos personales de Cuénteme su Caso S.A.S., conforme a la Ley 1581 de 2012.",
  path: "/tratamiento-de-datos",
});

/*
 * ESTRUCTURA BASE — no es un texto jurídico definitivo.
 * Sigue los contenidos mínimos que exige la regulación colombiana para una política de tratamiento.
 * Los campos marcados con <Pending> deben completarse y el documento debe ser aprobado por la firma.
 */
const sections: LegalSection[] = [
  {
    title: "Responsable del tratamiento",
    body: (
      <p>
        <strong>{siteConfig.legalName}</strong>, NIT <Pending>por completar</Pending>, con domicilio en {fullAddress},
        correo electrónico {siteConfig.contact.email} y teléfono {siteConfig.contact.phones[0].display}.
      </p>
    ),
  },
  {
    title: "Marco normativo",
    body: (
      <p>
        Esta política se adopta en cumplimiento de la Ley 1581 de 2012 y sus normas reglamentarias. <Pending>La firma debe
        verificar y citar las normas reglamentarias aplicables vigentes.</Pending>
      </p>
    ),
  },
  {
    title: "Datos que recolectamos",
    body: (
      <>
        <p>A través de este sitio recolectamos únicamente los datos necesarios para atender su solicitud:</p>
        <ul>
          <li>Nombre completo, correo electrónico, teléfono y ciudad o país de residencia.</li>
          <li>El área jurídica relacionada y una descripción general de su consulta.</li>
          <li>El medio de contacto que usted prefiere.</li>
        </ul>
        <p>
          El sitio no solicita datos sensibles ni documentos. <Pending>Describir aquí el tratamiento de datos sensibles
          o de menores que pueda surgir durante la prestación del servicio, si aplica.</Pending>
        </p>
      </>
    ),
  },
  {
    title: "Finalidades del tratamiento",
    body: (
      <>
        <ul>
          <li>Responder su consulta y contactarle por el medio que eligió.</li>
          <li>Evaluar su caso y presentarle una propuesta de servicios.</li>
          <li>Prestar los servicios jurídicos contratados.</li>
        </ul>
        <p>
          <Pending>Indicar otras finalidades, por ejemplo envío de información institucional, solo si se solicitará
          autorización específica para ellas.</Pending>
        </p>
      </>
    ),
  },
  {
    title: "Derechos de los titulares",
    body: (
      <p>
        Como titular de los datos, usted puede conocer, actualizar y rectificar sus datos; solicitar prueba de la
        autorización otorgada; ser informado sobre el uso dado a sus datos; presentar quejas ante la Superintendencia de
        Industria y Comercio; revocar la autorización o solicitar la supresión de sus datos cuando proceda; y acceder
        gratuitamente a ellos. <Pending>Revisar y ajustar la redacción definitiva con la firma.</Pending>
      </p>
    ),
  },
  {
    title: "Procedimiento para consultas y reclamos",
    body: (
      <p>
        Las consultas y reclamos pueden dirigirse al correo {siteConfig.contact.email} o a la dirección de la oficina.{" "}
        <Pending>Definir el área o persona responsable de atender las solicitudes y los plazos de respuesta conforme a la
        ley.</Pending>
      </p>
    ),
  },
  {
    title: "Seguridad y confidencialidad",
    body: (
      <p>
        Aplicamos medidas técnicas y administrativas razonables para proteger la información y la tratamos con la
        reserva propia del secreto profesional. <Pending>Describir las medidas concretas y los encargados del tratamiento
        (por ejemplo, proveedores de alojamiento o CRM).</Pending>
      </p>
    ),
  },
  {
    title: "Vigencia",
    body: (
      <p>
        Esta política rige desde <Pending>fecha de aprobación</Pending>. Las bases de datos se conservarán durante el
        tiempo necesario para cumplir las finalidades descritas. <Pending>Definir el periodo de vigencia.</Pending>
      </p>
    ),
  },
];

export default function DataPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Protección de datos"
        title="Política de tratamiento de datos personales"
        breadcrumbs={[{ name: "Política de tratamiento de datos", path: "/tratamiento-de-datos" }]}
      />
      <LegalDocument sections={sections} updatedAt={null} />
    </>
  );
}
