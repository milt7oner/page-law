import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { practiceAreas } from "@/data/practice-areas";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { path: "", priority: 1 },
    { path: "/contacto", priority: 0.9 },
    { path: "/servicios", priority: 0.9 },
    { path: "/areas", priority: 0.9 },
    { path: "/nosotros", priority: 0.7 },
    { path: "/privacidad", priority: 0.2 },
    { path: "/tratamiento-de-datos", priority: 0.2 },
  ];

  return [
    ...staticRoutes.map(({ path, priority }) => ({
      url: `${siteConfig.url}${path}`,
      changeFrequency: "monthly" as const,
      priority,
    })),
    ...practiceAreas.map((area) => ({
      url: `${siteConfig.url}/areas/${area.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
