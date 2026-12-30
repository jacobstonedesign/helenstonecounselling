import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-content";

const sectionPages = [
  "about-helen",
  "qualifications-experience",
  "person-centred",
  "trauma-debriefing",
  "counselling-supervision",
  "fees",
  "contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...sectionPages.map((slug) => ({
      url: `${siteUrl}/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${siteUrl}/workshops`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.6,
    },
  ];
}
