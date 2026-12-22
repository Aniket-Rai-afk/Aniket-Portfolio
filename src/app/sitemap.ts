import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { blogs } from "@/lib/posts";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: SITE_URL, lastModified: new Date("2026-12-22"), changeFrequency: "monthly", priority: 1 },
        { url: `${SITE_URL}/ai-security-engineer`, lastModified: new Date("2026-12-22"), changeFrequency: "monthly", priority: 0.9 },
        { url: `${SITE_URL}/blogs`, lastModified: new Date("2026-12-22"), changeFrequency: "monthly", priority: 0.7 },
        ...blogs.map((b) => ({
            url: `${SITE_URL}${b.link}`,
            lastModified: new Date(b.date),
            changeFrequency: "yearly" as const,
            priority: 0.6,
        })),
    ];
}
