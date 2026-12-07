import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CookieConsent from "@/components/analytics/CookieConsent";
import GoogleTag from "@/components/analytics/GoogleTag";
import JsonLd from "@/components/ui/JsonLd";
import { businessConfig } from "@/config/business";
import { orgJsonLd, websiteJsonLd } from "@/lib/seo";
import { siteVerification } from "@/config/analytics";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(businessConfig.domain),
  applicationName: businessConfig.name,
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/favicon.ico", sizes: "48x48" }], apple: "/apple-touch-icon.png" },
  authors: [{ name: businessConfig.name, url: businessConfig.domain }],
  creator: businessConfig.name,
  publisher: businessConfig.name,
  category: "Consumer assistance",
  formatDetection: { telephone: false, email: false, address: false },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  verification: {
    google: siteVerification.google || undefined,
    yandex: siteVerification.yandex || undefined,
    other: siteVerification.bing ? { "msvalidate.01": siteVerification.bing } : undefined,
  },
  title: { default: "Shopping Support | Independent Online Shopping Assistance", template: `%s | ${businessConfig.name}` },
  description: "Get independent guidance for online shopping inquiries, purchase-related questions, order information and delivery resources.",
};

export const viewport: Viewport = { themeColor: "#08090B", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CookieConsent />
        <GoogleTag />
        <JsonLd data={orgJsonLd} />
        <JsonLd data={websiteJsonLd} />
      </body>
    </html>
  );
}
