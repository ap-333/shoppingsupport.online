import type { MetadataRoute } from "next";
import { businessConfig } from "@/config/business";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${businessConfig.name} | Independent Online Shopping Assistance`,
    short_name: businessConfig.name,
    description: "Independent guidance for online shopping inquiries, purchase-related questions, order information and delivery resources.",
    start_url: "/",
    scope: "/",
    display: "browser",
    background_color: "#08090B",
    theme_color: "#08090B",
    lang: "en-US",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
