import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-wrap px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({
  children, id, tone = "base", className = "", labelledBy, decor,
}: { children: ReactNode; id?: string; tone?: "base" | "alt"; className?: string; labelledBy?: string; decor?: ReactNode }) {
  return (
    <section id={id} aria-labelledby={labelledBy}
      className={`relative overflow-hidden py-16 sm:py-24 ${tone === "alt" ? "border-y border-line bg-bg-2" : ""} ${className}`}>
      {decor}
      <Container className="relative z-10">{children}</Container>
    </section>
  );
}

export function SectionHeading({
  id, eyebrow, title, copy, align = "left", as: Tag = "h2",
}: { id?: string; eyebrow?: string; title: string; copy?: string; align?: "left" | "center"; as?: "h1" | "h2" }) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent-2">{eyebrow}</p>}
      <Tag id={id} className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{title}</Tag>
      {copy && <p className="mt-4 text-lg text-fg-2">{copy}</p>}
    </div>
  );
}
