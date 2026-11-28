import type { MetadataRoute } from "next";
import { ventures } from "@/lib/ventures";
export default function sitemap(): MetadataRoute.Sitemap { const baseUrl = "https://jothamhall.com"; const now = new Date(); return [
{ url: baseUrl, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
{ url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
{ url: `${baseUrl}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
{ url: `${baseUrl}/services/ai-automation`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
{ url: `${baseUrl}/services/revenue-systems`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
{ url: `${baseUrl}/services/strategic-consulting`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
{ url: `${baseUrl}/services/systems-architecture`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
{ url: `${baseUrl}/ventures`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
{ url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
{ url: `${baseUrl}/credits`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
{ url: `${baseUrl}/miami`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
{ url: `${baseUrl}/miami/vibe-coding`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
{ url: `${baseUrl}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
{ url: `${baseUrl}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
...ventures.map((venture) => ({ url: `${baseUrl}/ventures/${venture.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
]; }
