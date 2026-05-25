import type { MetadataRoute } from "next";
import { WORK_PROJECTS } from "../lib/content";

export const dynamic = "force-static";

// Dates de dernière modification réelles par page
// À mettre à jour manuellement quand le contenu d'une page change
const d = (s: string) => new Date(s);

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://akirabanelabs.fr";
  return [
    { url: `${base}/`,                         lastModified: d("2026-05-26"), changeFrequency: "weekly",  priority: 1.0 },
    { url: `${base}/a-propos`,                 lastModified: d("2026-05-26"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/services/site-vitrine`,    lastModified: d("2026-05-26"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/services/application-web`, lastModified: d("2026-05-26"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/services/refonte-audit`,   lastModified: d("2026-05-26"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/blog`,                     lastModified: d("2026-05-26"), changeFrequency: "weekly",  priority: 0.7 },
    ...WORK_PROJECTS.map((p) => ({
      url: `${base}/realisations/${p.slug}`,
      lastModified: d("2026-05-26"),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];
}
