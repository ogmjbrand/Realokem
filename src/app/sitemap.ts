import type { MetadataRoute } from "next";
import { legalOrder } from "@/content/legal";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages: MetadataRoute.Sitemap = [
    { url: site.url, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/get-started`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
  ];

  for (const slug of legalOrder) {
    pages.push({
      url: `${site.url}/legal/${slug}`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.4,
    });
  }

  return pages;
}
