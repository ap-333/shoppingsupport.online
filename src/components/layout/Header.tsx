"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MessageSquare } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { PhoneText } from "@/components/ui/Phone";
import { btnPrimary } from "@/components/ui/Button";
import { navLinks } from "@/lib/content";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); btnRef.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const link = (href: string) =>
    `rounded-md px-3 py-2 text-[15px] transition-colors ${pathname === href ? "text-fg" : "text-fg-2 hover:text-fg"}`;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-cta focus:px-4 focus:py-2 focus:text-cta-fg">
        Skip to main content
      </a>
      <div className="mx-auto flex h-16 w-full max-w-wrap items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined} className={link(l.href)}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <span className="hidden xl:block"><PhoneText className="text-sm font-medium text-fg-2" /></span>
          <span className="hidden sm:block">
            <Link href="/contact" className={`${btnPrimary} !min-h-10 whitespace-nowrap !px-4 text-sm`}>Contact Our Team</Link>
          </span>
          <span className="sm:hidden max-[269px]:hidden">
            <Link href="/contact" aria-label="Contact Our Team" className={`${btnPrimary} !min-h-10 whitespace-nowrap !px-3`}>
              <MessageSquare aria-hidden className="size-4" />
              <span className="text-sm">Contact</span>
            </Link>
          </span>
          <button
            ref={btnRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="grid size-11 place-items-center rounded-md border border-line text-fg hover:bg-card lg:hidden"
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </div>
      <nav id="mobile-nav" aria-label="Mobile" hidden={!open} className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-bg-2 lg:hidden">
        <ul className="mx-auto max-w-wrap px-5 py-3 sm:px-8">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} aria-current={pathname === l.href ? "page" : undefined}
                className="flex min-h-12 items-center border-b border-line text-base text-fg last:border-0">
                {l.label}
              </Link>
            </li>
          ))}
          <li className="py-4 text-sm text-fg-2"><PhoneText icon /></li>
        </ul>
      </nav>
    </header>
  );
}
