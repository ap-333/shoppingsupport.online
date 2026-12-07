import Link from "next/link";
import type { ReactNode } from "react";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-6 text-[15px] font-semibold transition-colors duration-200";
export const btnPrimary = `${base} bg-cta text-cta-fg hover:bg-cta-hover`;
export const btnSecondary = `${base} border border-line text-fg hover:border-accent-2 hover:bg-card`;

export function ButtonLink({
  href, variant = "primary", children, className = "",
}: { href: string; variant?: "primary" | "secondary"; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`${variant === "primary" ? btnPrimary : btnSecondary} ${className}`}>
      {children}
    </Link>
  );
}
