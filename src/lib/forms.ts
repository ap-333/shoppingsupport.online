export const contactCategories = [
  "General Shopping Inquiry",
  "Order Information Guidance",
  "Delivery Information Guidance",
  "Shopping Navigation",
  "Other",
] as const;

export const privacyCategories = [
  "Do Not Sell or Share My Personal Information",
  "Request to Know / Access My Information",
  "Request to Delete My Information",
  "Request to Correct My Information",
  "Other Privacy Request",
] as const;

export type FieldErrors = Record<string, string>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Heuristics for credentials we explicitly tell people not to send.
const CARD = /\b(?:\d[ -]?){13,19}\b/;

export function sensitiveContent(text: string): boolean {
  return CARD.test(text);
}

export type FormKind = "contact" | "privacy";

/** Shared by client (instant feedback) and server (authoritative). */
export function validate(kind: FormKind, v: Record<string, unknown>): FieldErrors {
  const e: FieldErrors = {};
  const s = (k: string) => (typeof v[k] === "string" ? (v[k] as string).trim() : "");
  const name = s("name");
  if (name.length < 2) e.name = "Please enter your full name.";
  else if (name.length > 100) e.name = "Name is too long.";
  const email = s("email");
  if (!EMAIL.test(email)) e.email = "Please enter a valid email address.";
  else if (email.length > 200) e.email = "Email is too long.";
  const cats: readonly string[] = kind === "contact" ? contactCategories : privacyCategories;
  if (!cats.includes(s("category"))) e.category = "Please choose a category.";
  const msg = s("message");
  if (msg.length < 10) e.message = kind === "contact" ? "Please write at least 10 characters." : "Please describe your request (at least 10 characters).";
  else if (msg.length > 3000) e.message = "Message is too long (3,000 characters maximum).";
  else if (sensitiveContent(msg)) e.message = "This looks like it may contain a card number. Please remove it. We never need payment details.";
  if (v.consent !== true && v.consent !== "true" && v.consent !== "on") e.consent = "Please confirm your consent to continue.";
  return e;
}

/* ---- Simple in-memory rate limiter (per instance). Replace with a shared store (e.g. Redis) when scaling out. ---- */
const hits = new Map<string, number[]>();
export function rateLimited(key: string, max = 5, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now();
  const arr = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (arr.length >= max) { hits.set(key, arr); return true; }
  arr.push(now);
  hits.set(key, arr);
  if (hits.size > 5000) for (const [k, ts] of hits) if (!ts.some((t) => now - t < windowMs)) hits.delete(k);
  return false;
}
