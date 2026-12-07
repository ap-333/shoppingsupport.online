"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import Accordion from "@/components/ui/Accordion";
import type { Faq } from "@/lib/content";

export default function FaqSearch({ faqs, categories }: { faqs: Faq[]; categories: readonly string[] }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const filtered = useMemo(
    () => (q ? faqs.filter((f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)) : faqs),
    [faqs, q],
  );
  return (
    <div>
      <div role="search">
        <label htmlFor="faq-search" className="text-sm font-medium text-fg">Search the FAQ</label>
        <div className="relative mt-2 max-w-xl">
          <Search aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-muted" />
          <input id="faq-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="e.g. refunds, password, delivery"
            className="min-h-12 w-full rounded-md border border-line bg-bg pl-11 pr-3.5 text-base text-fg placeholder:text-muted hover:border-accent-2" />
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-sm text-muted">{q ? `${filtered.length} result${filtered.length === 1 ? "" : "s"}` : ""}</p>
      </div>
      <div className="mt-8 space-y-12">
        {categories.map((c) => {
          const items = filtered.filter((f) => f.category === c);
          if (!items.length) return null;
          return (
            <section key={c} aria-labelledby={`cat-${c.replace(/\W+/g, "-")}`}>
              <h2 id={`cat-${c.replace(/\W+/g, "-")}`} className="mb-3 text-2xl font-semibold tracking-tight text-fg">{c}</h2>
              <Accordion key={q} items={items.map(({ q, a }) => ({ q, a }))} />
            </section>
          );
        })}
        {!filtered.length && <p className="text-fg-2">No questions match your search. Try different words, or <a href="/contact" className="text-fg underline underline-offset-4">contact our team</a>.</p>}
      </div>
    </div>
  );
}
