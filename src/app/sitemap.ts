import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { formatSlugs } from "@/lib/formats";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-04-27");

  const converterPages = formatSlugs.map((slug) => ({
    url: `${SITE_URL}/heic-to-${slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 1.0,
    },
    ...converterPages,
    {
      url: `${SITE_URL}/about`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    },
  ];
}
