import type { Metadata } from "next";
import { businessConfig } from "@/config/business";

export function pageMeta(opts: { title: string; description: string; path: string; noindex?: boolean }): Metadata {
  const url = `${businessConfig.domain}${opts.path}`;
  return {
    title: { absolute: opts.title },
    description: opts.description,
    alternates: { canonical: opts.path, languages: { "en-US": opts.path } },
    robots: opts.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "website",
      url,
      siteName: businessConfig.name,
      title: opts.title,
      description: opts.description,
      locale: "en_US",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Shopping Support logo on a dark background" }],
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description, images: ["/opengraph-image"] },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem", position: i + 1, name: it.name, item: `${businessConfig.domain}${it.path}`,
    })),
  };
}

export const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: businessConfig.name,
  url: businessConfig.domain,
  logo: `${businessConfig.domain}/icon-512.png`,
  description: "Independently operated online shopping assistance service providing general guidance.",
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: businessConfig.name,
  url: `${businessConfig.domain}/`,
  inLanguage: "en-US",
};
