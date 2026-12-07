"use client";

import { useId, useRef, useState } from "react";
import { AlertTriangle, CheckCircle2, Info } from "lucide-react";
import Link from "next/link";
import { validate, contactCategories, privacyCategories, type FormKind, type FieldErrors } from "@/lib/forms";
import { trackFormSuccess } from "@/lib/analytics";
import { btnPrimary } from "./Button";

type Status = "idle" | "sending" | "success" | "error" | "not_configured";

const input =
  "mt-2 block min-h-12 w-full rounded-md border border-line bg-bg px-3.5 py-2.5 text-base text-fg placeholder:text-muted hover:border-accent-2 aria-[invalid=true]:border-red-400";

export default function InquiryForm({
  kind, endpoint, submitLabel, messageLabel, categoryLabel,
}: { kind: FormKind; endpoint: string; submitLabel: string; messageLabel: string; categoryLabel: string }) {
  const uid = useId();
  const startedAt = useRef<number>(0);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>(endpoint ? "idle" : "not_configured");
  const [serverMsg, setServerMsg] = useState("");
  const categories = kind === "contact" ? contactCategories : privacyCategories;

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const data = {
      name: fd.get("name"), email: fd.get("email"), category: fd.get("category"),
      message: fd.get("message"), consent: fd.get("consent") === "on",
      website: fd.get("website"), startedAt: startedAt.current,
    };
    const errs = validate(kind, data);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      (ev.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    // Spam protection: honeypot filled or submitted implausibly fast -> pretend success, send nothing.
    if (data.website || (startedAt.current && Date.now() - startedAt.current < 3000)) { setStatus("success"); return; }
    if (!endpoint) { setStatus("not_configured"); return; }
    setStatus("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: data.name, email: data.email, category: data.category, message: data.message,
          consent: "yes", _subject: `[Shopping Support] ${kind === "contact" ? "Contact inquiry" : "Privacy request"}: ${data.category}`,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus("success");
        if (kind === "contact") trackFormSuccess();
        return;
      }
      setServerMsg(json.error ?? json.message ?? "We could not send your message. Please try again later.");
      setStatus("error");
    } catch {
      setServerMsg("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-lg border border-success/40 bg-card p-7">
        <CheckCircle2 aria-hidden className="size-6 text-success" />
        <h3 className="mt-3 text-xl font-semibold text-fg">Thank you. Your message was sent.</h3>
        <p className="mt-2 text-fg-2">We will review it and respond using the email address you provided. Response times may vary.</p>
      </div>
    );
  }

  const err = (k: string) => errors[k];
  const field = (k: string) => ({ id: `${uid}-${k}`, name: k, "aria-invalid": err(k) ? true : undefined, "aria-describedby": err(k) ? `${uid}-${k}-err` : undefined });
  const Err = ({ k }: { k: string }) => err(k) ? <p id={`${uid}-${k}-err`} className="mt-1.5 text-sm text-red-300">{err(k)}</p> : null;

  return (
    <form onSubmit={onSubmit} noValidate onFocus={() => { if (!startedAt.current) startedAt.current = Date.now(); }} className="space-y-5">
      {status === "not_configured" && (
        <div role="status" className="flex gap-3 rounded-md border border-line bg-elevated p-4 text-sm text-fg-2">
          <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-2" />
          <p><strong className="text-fg">Form submission is not yet configured.</strong> Messages sent through this form are not delivered at this time. Please check back soon.</p>
        </div>
      )}
      <div className="flex gap-3 rounded-md border border-line bg-bg-2 p-4 text-sm text-fg-2">
        <AlertTriangle aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-2" />
        <p>Do not submit passwords, payment card information, one-time verification codes or other sensitive account information.</p>
      </div>

      <div>
        <label htmlFor={`${uid}-name`} className="text-sm font-medium text-fg">Full Name</label>
        <input {...field("name")} type="text" autoComplete="name" required maxLength={100} className={input} />
        <Err k="name" />
      </div>
      <div>
        <label htmlFor={`${uid}-email`} className="text-sm font-medium text-fg">Email Address</label>
        <input {...field("email")} type="email" autoComplete="email" required maxLength={200} className={input} />
        <Err k="email" />
      </div>
      <div>
        <label htmlFor={`${uid}-category`} className="text-sm font-medium text-fg">{categoryLabel}</label>
        <select {...field("category")} required defaultValue="" className={input}>
          <option value="" disabled>Select a category</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <Err k="category" />
      </div>
      <div>
        <label htmlFor={`${uid}-message`} className="text-sm font-medium text-fg">{messageLabel}</label>
        <textarea {...field("message")} required rows={6} maxLength={3000} className={input} />
        <Err k="message" />
      </div>
      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div>
        <div className="flex items-start gap-3">
          <input {...field("consent")} type="checkbox" required className="mt-1 size-5 shrink-0 accent-[#f47b20]" />
          <label htmlFor={`${uid}-consent`} className="text-sm text-fg-2">
            I consent to Shopping Support using the information I provide to respond to my {kind === "contact" ? "inquiry" : "request"}, as described in the{" "}
            <Link href="/privacy-policy" className="text-fg underline underline-offset-4">Privacy Policy</Link>.
          </label>
        </div>
        <Err k="consent" />
      </div>

      {status === "error" && <p role="alert" className="text-sm text-red-300">{serverMsg}</p>}
      <button type="submit" disabled={status === "sending" || status === "not_configured"}
        className={`${btnPrimary} w-full disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto`}>
        {status === "sending" ? "Sending…" : submitLabel}
      </button>
    </form>
  );
}
