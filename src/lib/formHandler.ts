import { NextResponse } from "next/server";
import { businessConfig } from "@/config/business";
import { validate, rateLimited, type FormKind } from "./forms";
import { isMailConfigured, sendFormEmail } from "./mailer";

const MIN_FILL_MS = 3000;

export async function handleForm(req: Request, kind: FormKind) {
  // Basic CSRF defense: same-origin only.
  const origin = req.headers.get("origin");
  if (origin) {
    const host = req.headers.get("host");
    let ok = false;
    try { ok = new URL(origin).host === host || origin === businessConfig.domain; } catch {}
    if (!ok) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  if (!isMailConfigured()) {
    return NextResponse.json(
      { error: "not_configured", message: "Form submission is not yet configured. Your message was not sent." },
      { status: 503 },
    );
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  if (rateLimited(`${kind}:${ip}`)) {
    return NextResponse.json({ error: "rate_limited", message: "Too many submissions. Please try again later." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "bad_request" }, { status: 400 }); }

  // Spam protection: honeypot + minimum fill time. Pretend success so bots learn nothing.
  const startedAt = Number(body.startedAt);
  if (body.website || !Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
    return NextResponse.json({ ok: true });
  }

  const errors = validate(kind, body);
  if (Object.keys(errors).length) return NextResponse.json({ error: "validation", errors }, { status: 422 });

  const s = (k: string) => String(body[k]).trim();
  try {
    await sendFormEmail({
      subject: `[${businessConfig.name}] ${kind === "contact" ? "Contact inquiry" : "Privacy request"}: ${s("category")}`.replace(/[\r\n]/g, " "),
      replyTo: s("email"),
      text: `Name: ${s("name")}\nEmail: ${s("email")}\nCategory: ${s("category")}\nConsent given: yes\n\n${s("message")}\n`,
    });
  } catch {
    return NextResponse.json({ error: "send_failed", message: "We could not send your message. Please try again later." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
