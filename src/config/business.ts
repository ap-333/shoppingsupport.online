/**
 * Centralized business configuration.
 * Every public reference to name, phone, email and address must come from here.
 *
 * LAUNCH CHECKLIST: replace the placeholder values below.
 */
export const businessConfig = {
  name: "Shopping Support",
  domain: "https://shoppingsupport.online",
  /** E.164-style number used for tel: links, e.g. "+18005550123". */
  phone: "+1 (888) 598-3160",
  /** Human-readable number shown on the site, e.g. "+1 (800) 555-0123". */
  phoneDisplay: "+1 (888) 598-3160",
  email: "[INSERT BUSINESS EMAIL]",
  address: "[INSERT VERIFIED BUSINESS ADDRESS]",
  country: "United States",
  year: 2026,
} as const;

/** True only when the phone contains no placeholder characters and has 10-15 digits. */
export const isPhoneConfigured: boolean = (() => {
  const raw = businessConfig.phone;
  if (/[Xx\[\]]/.test(raw)) return false;
  const digits = raw.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
})();

export const isEmailConfigured: boolean = /^[^\s@\[\]]+@[^\s@\[\]]+\.[^\s@\[\]]+$/.test(
  businessConfig.email,
);

export const isAddressConfigured: boolean = !/[\[\]]/.test(businessConfig.address);

/** tel: href, or null while the number is a placeholder. */
export const phoneHref: string | null = isPhoneConfigured
  ? `tel:+${businessConfig.phone.replace(/\D/g, "")}`
  : null;

export const emailHref: string | null = isEmailConfigured
  ? `mailto:${businessConfig.email}`
  : null;

/** Date shown on legal pages. Update whenever a legal page materially changes. */
export const legalLastUpdated = "January 1, 2026";

/** Legal identity details. Not invented: complete these with verified information before launch. */
export const legalConfig = {
  operatorName: "[INSERT LEGAL ENTITY NAME]",
  governingLaw: "[INSERT GOVERNING STATE / JURISDICTION]",
  privacyContactEmail: businessConfig.email,
} as const;
export const isLegalConfigured: boolean = !Object.values(legalConfig).some((v) => /[\[\]]/.test(v));
