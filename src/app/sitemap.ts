import type { MetadataRoute } from "next";
import { businessConfig, legalLastUpdated } from "@/config/business";

const pages: { path: string; priority: number; freq: "weekly" | "monthly" | "yearly"; legal?: boolean }[] = [
  { path: "/", priority: 1, freq: "weekly" },
  { path: "/services", priority: 0.9, freq: "monthly" },
  { path: "/contact", priority: 0.9, freq: "monthly" },
  { path: "/about", priority: 0.7, freq: "monthly" },
  { path: "/faq", priority: 0.7, freq: "monthly" },
  { path: "/privacy-policy", priority: 0.3, freq: "yearly", legal: true },
  { path: "/terms-and-conditions", priority: 0.3, freq: "yearly", legal: true },
  { path: "/disclaimer", priority: 0.3, freq: "yearly", legal: true },
  { path: "/advertiser-disclosure", priority: 0.3, freq: "yearly", legal: true },
  { path: "/do-not-sell", priority: 0.3, freq: "yearly", legal: true },
];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const built = new Date();
  return pages.map((p) => ({
    url: p.path === "/" ? businessConfig.domain : `${businessConfig.domain}${p.path}`,
    lastModified: p.legal ? new Date(legalLastUpdated) : built,
    changeFrequency: p.freq,
    priority: p.priority,
  }));
}
