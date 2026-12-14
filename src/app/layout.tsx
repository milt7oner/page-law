import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { siteConfig } from "@/config/site";
import { legalServiceJsonLd } from "@/lib/seo";
import { MotionProvider } from "@/components/animations/motion-provider";
import { FloatingContact } from "@/components/layout/floating-contact";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/navigation/site-header";
import { JsonLd } from "@/components/ui/json-ld";
import "./globals.css";

// Serif editorial para titulares + sans geométrica legible para interfaz y lectura
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Abogados en Popayán`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: "/",
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Abogados en Popayán`,
    description: siteConfig.description,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: siteConfig.allowIndexing, follow: siteConfig.allowIndexing },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#101010",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CO" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="min-h-dvh">
        <JsonLd data={legalServiceJsonLd()} />
        <MotionProvider>
          <SiteHeader />
          <main id="contenido">{children}</main>
          <SiteFooter />
          <FloatingContact />
        </MotionProvider>
      </body>
    </html>
  );
}
