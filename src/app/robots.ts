import type { MetadataRoute } from "next";
import { businessConfig } from "@/config/business";

/** Every crawler is allowed everywhere. Named bots are listed explicitly because some
 *  (notably AdsBot-Google, which reviews Google Ads landing pages) ignore the wildcard group. */
const bots = [
  "Googlebot", "Googlebot-Image", "Googlebot-News", "Googlebot-Video", "Storebot-Google", "Google-InspectionTool", "GoogleOther",
  "AdsBot-Google", "AdsBot-Google-Mobile", "Mediapartners-Google", "APIs-Google", "Google-Extended",
  "Bingbot", "BingPreview", "msnbot", "Slurp", "DuckDuckBot", "Baiduspider", "YandexBot", "Applebot", "Applebot-Extended",
  "facebookexternalhit", "Twitterbot", "LinkedInBot", "Pinterestbot", "Slackbot", "WhatsApp", "TelegramBot", "Discordbot",
  "GPTBot", "ChatGPT-User", "OAI-SearchBot", "ClaudeBot", "Claude-User", "Claude-SearchBot", "anthropic-ai", "PerplexityBot", "Perplexity-User",
  "CCBot", "Amazonbot", "Bytespider", "cohere-ai", "MistralAI-User", "DuckAssistBot", "YouBot", "SemrushBot", "AhrefsBot",
];

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...bots.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: `${businessConfig.domain}/sitemap.xml`,
    host: businessConfig.domain,
  };
}
