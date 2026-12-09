import type { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://valinztech.com";

type Freq = "weekly" | "monthly" | "yearly";

// Bump a page's date only when its content changes (a build-time new Date() gave every URL the same lastmod).
const routes: [path: string, lastModified: string, changeFrequency: Freq, priority: number][] = [
  ["/", "2026-12-09", "weekly", 1.0],
  ["/services", "2026-11-07", "weekly", 0.9],
  ["/dpdpa-compliance", "2026-11-07", "weekly", 0.9],
  ["/ai-infra-governance", "2026-12-09", "weekly", 0.9],
  ["/contact", "2026-11-07", "monthly", 0.8],
  ["/privacy-policy", "2026-04-10", "yearly", 0.3],
  ["/terms-of-service", "2026-03-29", "yearly", 0.3],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(([path, lastModified, changeFrequency, priority]) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(lastModified),
    changeFrequency,
    priority,
  }));
}
