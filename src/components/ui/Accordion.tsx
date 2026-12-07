"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";

export type AccordionItem = { q: string; a: string };

export default function Accordion({ items }: { items: AccordionItem[] }) {
  const base = useId();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((it, i) => {
        const isOpen = open === i;
        const bid = `${base}-b-${i}`;
        const hid = `${base}-h-${i}`;
        return (
          <div key={it.q}>
            <h3>
              <button
                id={hid}
                type="button"
                aria-expanded={isOpen}
                aria-controls={bid}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left text-base font-medium text-fg hover:text-white sm:text-lg"
              >
                <span>{it.q}</span>
                <Plus aria-hidden className={`size-5 shrink-0 text-accent-2 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`} />
              </button>
            </h3>
            <div id={bid} role="region" aria-labelledby={hid} hidden={!isOpen} className="pb-5 pr-9 text-fg-2">
              {it.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
