import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { practiceAreas } from "@/data/practice-areas";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
}

/** Metadata por página con canonical y Open Graph coherentes. */
export function buildMetadata({ title, description, path }: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
    },
    twitter: { card: "summary_large_image", title: `${title} | ${siteConfig.name}`, description },
  };
}

/** Datos estructurados Schema.org para una firma jurídica con sede física (SEO local). */
export function legalServiceJsonLd() {
  const { contact } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "@id": `${siteConfig.url}/#firma`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    description: siteConfig.description,
    url: siteConfig.url,
    email: contact.email,
    telephone: contact.phones.map((phone) => phone.tel),
    image: `${siteConfig.url}/opengraph-image`,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address.street,
      addressLocality: contact.address.city,
      addressRegion: contact.address.region,
      addressCountry: contact.address.countryCode,
    },
    areaServed: [
      { "@type": "City", name: "Popayán" },
      { "@type": "Country", name: "Colombia" },
    ],
    knowsLanguage: "es",
    sameAs: siteConfig.social.map((social) => social.href),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Áreas de práctica",
      itemListElement: practiceAreas.map((area) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: area.name, url: `${siteConfig.url}/areas/${area.slug}` },
      })),
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}
