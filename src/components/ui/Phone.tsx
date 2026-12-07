"use client";

import { Phone as PhoneIcon } from "lucide-react";
import { businessConfig, isPhoneConfigured, phoneHref } from "@/config/business";
import { trackCallClick } from "@/lib/analytics";
import { btnPrimary } from "./Button";

/** Inline phone number. A tel: link only when the number is configured; plain text otherwise. */
export function PhoneText({ className = "", icon = false }: { className?: string; icon?: boolean }) {
  const inner = (
    <>
      {icon && <PhoneIcon aria-hidden className="size-4 shrink-0" />}
      <span>{businessConfig.phoneDisplay}</span>
    </>
  );
  if (isPhoneConfigured && phoneHref) {
    return (
      <a href={phoneHref} onClick={trackCallClick} className={`inline-flex items-center gap-2 hover:text-white ${className}`}>
        {inner}
      </a>
    );
  }
  return <span className={`inline-flex items-center gap-2 ${className}`}>{inner}</span>;
}

/**
 * Primary call-to-action. Active tel: button when configured; otherwise a clearly inactive,
 * non-link display of the placeholder number (no click-to-call, no tracking).
 */
export function CallCta({
  label = "Call for Assistance", note = false, className = "",
}: { label?: string; note?: boolean; className?: string }) {
  if (isPhoneConfigured && phoneHref) {
    return (
      <a href={phoneHref} onClick={trackCallClick} className={`${btnPrimary} h-auto flex-col gap-0 py-2.5 ${className}`}>
        <span className="inline-flex items-center gap-2"><PhoneIcon aria-hidden className="size-4" />{label}</span>
        <span className="text-sm font-medium opacity-80">{businessConfig.phoneDisplay}</span>
      </a>
    );
  }
  return (
    <div className={className}>
      <div
        role="group"
        aria-label={`${label}: ${businessConfig.phoneDisplay}`}
        className="inline-flex min-h-12 cursor-not-allowed flex-col items-center justify-center rounded-md border border-line bg-elevated px-6 py-2.5 text-center"
      >
        <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-fg-2">
          <PhoneIcon aria-hidden className="size-4" />{label}
        </span>
        <span className="text-sm font-medium text-fg">{businessConfig.phoneDisplay}</span>
      </div>
      {note && <p className="mt-2 text-xs text-muted">Our telephone line will be published here when it becomes active.</p>}
    </div>
  );
}
