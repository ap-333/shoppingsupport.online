"use client";

import { useEffect, useState } from "react";
import { ShoppingBasket, FileText, Package, MessageCircle } from "lucide-react";
import LogoIcon from "@/components/ui/LogoIcon";

const nodes = [
  { Icon: ShoppingBasket, x: 17, y: 17, label: "Shopping process", note: "Understand common online shopping steps." },
  { Icon: FileText, x: 83, y: 17, label: "Order information", note: "Learn where order details are usually found." },
  { Icon: Package, x: 17, y: 83, label: "Delivery resources", note: "See where delivery information is published." },
  { Icon: MessageCircle, x: 83, y: 83, label: "Independent guidance", note: "Talk through your options and next steps." },
];

export default function HeroScene() {
  const [active, setActive] = useState(0);
  const [motion, setMotion] = useState(false);

  useEffect(() => {
    const m = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMotion(m);
    if (!m) return;
    const id = setInterval(() => setActive((a) => (a + 1) % nodes.length), 2600);
    return () => clearInterval(id);
  }, []);

  const a = nodes[active];
  return (
    <div className="mx-auto w-full max-w-md">
      <div role="img" aria-label="Abstract illustration connecting a shopping process, order information, delivery resources and an independent guidance conversation"
        className="relative aspect-square rounded-2xl border border-line bg-card">
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden>
          <circle cx="50" cy="50" r="30" fill="none" stroke="#292e36" strokeWidth=".4" strokeDasharray="1 2.2" className={motion ? "spin-slow" : ""} style={{ transformOrigin: "50px 50px", ["--sd" as string]: "90s" }} />
          <circle cx="50" cy="50" r="44" fill="none" stroke="#292e36" strokeWidth=".3" />
          {nodes.map((n, i) => (
            <line key={i} x1="50" y1="50" x2={n.x} y2={n.y} strokeWidth=".6" vectorEffect="non-scaling-stroke"
              stroke={i === active ? "#F47B20" : "#292e36"} strokeDasharray={i === active ? "2 2" : undefined}
              className={i === active && motion ? "dash-flow" : ""} />
          ))}
          {motion && (
            <circle key={active} r="1.6" fill="#F47B20">
              <animateMotion dur="1.6s" repeatCount="indefinite" path={`M50 50 L${a.x} ${a.y}`} />
            </circle>
          )}
        </svg>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <span className="ring-pulse absolute inset-0 rounded-2xl border border-accent/50" aria-hidden />
          <div className="relative grid size-24 place-items-center rounded-2xl border border-line bg-bg"><LogoIcon size={72} /></div>
        </div>
        {nodes.map((n, i) => (
          <div key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
            <span className={`grid size-14 place-items-center rounded-xl border bg-elevated transition-colors duration-500 sm:size-16 ${i === active ? "border-accent text-accent" : "border-line text-accent-2"}`}>
              <n.Icon aria-hidden className="size-6 sm:size-7" strokeWidth={1.5} />
            </span>
          </div>
        ))}
      </div>
      <div aria-live="off" className="mt-4 min-h-14 border-l-2 border-accent pl-4">
        <p className="text-sm font-semibold text-fg">{a.label}</p>
        <p className="text-sm text-fg-2">{a.note}</p>
      </div>
    </div>
  );
}
