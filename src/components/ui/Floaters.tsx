"use client";

import { useEffect, useRef } from "react";
import {
  ShoppingBag, Package, Headset, MessageCircle, Tag, Receipt, BadgeCheck, Truck,
  Search, ClipboardList, CreditCard, Navigation, type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  bag: ShoppingBag, box: Package, headset: Headset, chat: MessageCircle, tag: Tag,
  receipt: Receipt, check: BadgeCheck, truck: Truck, search: Search, list: ClipboardList,
  card: CreditCard, nav: Navigation,
};

export type Decor = {
  k: keyof typeof ICONS | "ring" | "plus" | "dots" | "arc";
  x: string; y: string;
  /** size in px (tile size for icons, diameter for shapes) */
  s?: number;
  /** parallax depth */
  d?: number;
  /** float animation delay (s) and duration (s) */
  delay?: number; dur?: number;
  tone?: "o" | "g";
  /** show on small screens too */
  m?: boolean;
};

function Shape({ it }: { it: Decor }) {
  const s = it.s ?? 56;
  const orange = it.tone === "o";
  const stroke = orange ? "#F47B20" : "#8C98A8";
  if (it.k === "ring")
    return (
      <svg width={s} height={s} viewBox="0 0 40 40" className="spin-slow" style={{ ["--sd" as string]: "50s" }}>
        <circle cx="20" cy="20" r="18" fill="none" stroke={stroke} strokeWidth="1" strokeDasharray="2 5" strokeLinecap="round" opacity=".7" />
        <circle cx="20" cy="2" r="2.2" fill={stroke} />
      </svg>
    );
  if (it.k === "plus")
    return (
      <svg width={s} height={s} viewBox="0 0 20 20"><path d="M10 3v14M3 10h14" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" opacity=".75" /></svg>
    );
  if (it.k === "dots")
    return (
      <svg width={s} height={s} viewBox="0 0 40 40">
        {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={5 + (i % 4) * 10} cy={5 + Math.floor(i / 4) * 10} r="1.4" fill={stroke} opacity=".55" />)}
      </svg>
    );
  if (it.k === "arc")
    return (
      <svg width={s} height={s} viewBox="0 0 40 40" className="spin-slow" style={{ ["--sd" as string]: "80s" }}>
        <path d="M6 20a14 14 0 0 1 28 0" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" opacity=".6" />
        <path d="M10 28a14 14 0 0 0 20 0" fill="none" stroke={stroke} strokeWidth="1" strokeLinecap="round" strokeDasharray="1 4" opacity=".6" />
      </svg>
    );
  const Icon = ICONS[it.k];
  return (
    <span
      className={`grid place-items-center rounded-lg border bg-card/70 ${orange ? "border-accent/40 text-accent" : "border-line text-accent-2"}`}
      style={{ width: s, height: s }}
    >
      <Icon aria-hidden strokeWidth={1.5} style={{ width: s * 0.46, height: s * 0.46 }} />
    </span>
  );
}

export default function Floaters({ items }: { items: Decor[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    let visible = false;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);
    const onMove = (e: PointerEvent) => {
      if (!visible) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", String((e.clientX / window.innerWidth - 0.5) * 2));
        el.style.setProperty("--my", String((e.clientY / window.innerHeight - 0.5) * 2));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { window.removeEventListener("pointermove", onMove); io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {items.map((it, i) => (
        <span key={i} className={`parallax absolute ${it.m ? "" : "hidden md:block"}`}
          style={{ left: it.x, top: it.y, ["--d" as string]: it.d ?? 12 }}>
          <span className="float-y block"
            style={{ ["--fl" as string]: `${it.delay ?? 0}s`, ["--fd" as string]: `${it.dur ?? 8}s` }}>
            <Shape it={it} />
          </span>
        </span>
      ))}
    </div>
  );
}
