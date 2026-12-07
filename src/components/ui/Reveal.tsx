"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Fades content in on scroll. Content is fully visible without JS and under reduced motion. */
export default function Reveal({
  children, delay = 0, className = "", as: Tag = "div",
}: { children: ReactNode; delay?: number; className?: string; as?: "div" | "li" }) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<"idle" | "hidden" | "in">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.9) return;
    setState("hidden");
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setState("in"); io.disconnect(); }
    }, { rootMargin: "0px 0px -8% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cls = state === "hidden" ? "reveal-hidden" : state === "in" ? "reveal-in" : "";
  const props = { ref: ref as never, className: `${cls} ${className}`, style: { ["--rd" as string]: `${delay}ms` } };
  return Tag === "li" ? <li {...props}>{children}</li> : <div {...props}>{children}</div>;
}
