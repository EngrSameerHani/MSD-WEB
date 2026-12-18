import { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";
import { servicePages } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now = new Date();

  const staticPages = [
    { url: base, priority: 1.0, changeFrequency: "weekly" as const },
    { url: `${base}/immigration`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${base}/family-law`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${base}/business-immigration`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${base}/about`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${base}/contact`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${base}/book-a-consultation`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${base}/careers`, priority: 0.6, changeFrequency: "monthly" as const },
    { url: `${base}/privacy-policy`, priority: 0.3, changeFrequency: "yearly" as const },
    { url: `${base}/cookie-policy`, priority: 0.3, changeFrequency: "yearly" as const },
    { url: `${base}/terms`, priority: 0.3, changeFrequency: "yearly" as const },
  ];

  const servicePageUrls = servicePages.map((p) => ({
    url: `${base}/${p.category}/${p.slug}`,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  }));

  return [...staticPages, ...servicePageUrls].map((page) => ({
    ...page,
    lastModified: now,
  }));
}
