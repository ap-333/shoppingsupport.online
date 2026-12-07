import Floaters from "@/components/ui/Floaters";
import type { ReactNode } from "react";
import { Container } from "./Container";
import Breadcrumbs from "./Breadcrumbs";
import JsonLd from "./JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

export default function PageHero({
  title, intro, crumb, path, children, meta,
}: { title: string; intro?: string; crumb: string; path: string; children?: ReactNode; meta?: string }) {
  return (
    <header className="relative overflow-hidden border-b border-line bg-bg-2 pb-12 pt-10 sm:pb-16 sm:pt-14">
      <div className="hidden xl:block"><Floaters items={[{ k: "ring", x: "86%", y: "16%", s: 90, d: 16, tone: "o", m: true }, { k: "bag", x: "92%", y: "58%", s: 44, d: 12, delay: 1, m: true }, { k: "plus", x: "96%", y: "78%", s: 20, d: 8, m: true }, { k: "dots", x: "80%", y: "70%", s: 56, d: 6, m: true }]} /></div>
      <Container className="relative z-10">
        <Breadcrumbs current={crumb} />
        <JsonLd data={breadcrumbJsonLd([{ name: crumb, path }])} />
        <h1 className="max-w-3xl text-[clamp(1.875rem,1.1rem+3.6vw,3rem)] font-semibold tracking-tight text-fg">{title}</h1>
        {intro && <p className="mt-5 max-w-3xl text-lg text-fg-2">{intro}</p>}
        {meta && <p className="mt-4 text-sm text-muted">{meta}</p>}
        {children}
      </Container>
    </header>
  );
}
