import type { ReactNode } from "react";
import Link from "next/link";
import PageHero from "./PageHero";
import { Container } from "./Container";
import { legalLastUpdated } from "@/config/business";
import { legalLinks } from "@/lib/content";

export type LegalSection = { id: string; title: string; body: ReactNode };

export default function LegalPage({
  title, intro, crumb, path, sections, callout, children,
}: { title: string; intro: string; crumb: string; path: string; sections: LegalSection[]; callout?: string; children?: ReactNode }) {
  return (
    <>
      <PageHero crumb={crumb} path={path} title={title} intro={intro} meta={`Last updated: ${legalLastUpdated}`} />
      <Container className="grid gap-12 py-14 lg:grid-cols-[260px_1fr] lg:py-20">
        <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <nav aria-label="On this page">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-accent-2">On this page</h2>
            <ol className="space-y-1.5 text-sm">
              {sections.map((s, i) => (
                <li key={s.id}><a href={`#${s.id}`} className="block py-1 text-fg-2 hover:text-fg">{i + 1}. {s.title}</a></li>
              ))}
            </ol>
          </nav>
        </aside>
        <article className="prose-legal min-w-0 max-w-3xl">
          {callout && (
            <p className="mb-8 rounded-md border border-line bg-card p-5 text-base font-medium text-fg" role="note">{callout}</p>
          )}
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-24">
              <h2 id={`${s.id}-h`}>{i + 1}. {s.title}</h2>
              {s.body}
            </section>
          ))}
          {children}
          <hr className="my-10 border-line" />
          <p className="text-sm">Related: {legalLinks.map((l, i) => (
            <span key={l.href}>{i > 0 && " · "}<Link href={l.href}>{l.label}</Link></span>
          ))}</p>
        </article>
      </Container>
    </>
  );
}
