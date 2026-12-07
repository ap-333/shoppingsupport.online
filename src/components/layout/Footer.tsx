import Link from "next/link";
import { Mail } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { PhoneText } from "@/components/ui/Phone";
import { CookiePreferencesButton } from "@/components/analytics/CookieConsent";
import { businessConfig, emailHref } from "@/config/business";
import { navLinks, legalLinks, footerDisclosure } from "@/lib/content";

export default function Footer() {
  const h = "mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-accent-2";
  const a = "inline-block py-1 text-[15px] text-fg-2 hover:text-fg";
  return (
    <footer className="border-t border-line bg-bg-2">
      <div className="mx-auto grid w-full max-w-wrap gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-[15px] text-fg-2">
            Independent guidance for common online shopping inquiries and purchase-related questions.
          </p>
        </div>
        <nav aria-label="Explore">
          <h2 className={h}>Explore</h2>
          <ul className="space-y-1">{navLinks.map((l) => <li key={l.href}><Link href={l.href} className={a}>{l.label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Legal">
          <h2 className={h}>Legal</h2>
          <ul className="space-y-1">
            {legalLinks.map((l) => <li key={l.href}><Link href={l.href} className={a}>{l.label}</Link></li>)}
            <li><CookiePreferencesButton className={`${a} text-left`} /></li>
          </ul>
        </nav>
        <div>
          <h2 className={h}>Contact</h2>
          <ul className="space-y-2.5 text-[15px] text-fg-2">
            <li className="flex gap-2"><span className="text-muted">Phone:</span> <PhoneText /></li>
            <li className="flex gap-2">
              <span className="text-muted">Email:</span>
              {emailHref ? <a href={emailHref} className="inline-flex items-center gap-1.5 hover:text-fg"><Mail aria-hidden className="size-4" />{businessConfig.email}</a> : <span>{businessConfig.email}</span>}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto w-full max-w-wrap px-5 py-8 sm:px-8">
          <p className="max-w-4xl text-sm leading-relaxed text-muted">{footerDisclosure}</p>
          <p className="mt-4 text-sm text-fg-2">© {businessConfig.year} {businessConfig.name}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
