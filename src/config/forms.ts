/**
 * Contact and privacy-request forms on a static host.
 * A static site cannot send email itself, so each form posts JSON to an external form service
 * (for example Formspree, Basin, Getform or your own endpoint). Leave a value empty and that form
 * states plainly that submission is not configured, instead of pretending to send.
 *
 * Example: contactEndpoint: "https://formspree.io/f/xxxxxxxx"
 */
export const formsConfig = {
  contactEndpoint: "",
  privacyEndpoint: "",
} as const;

export const isContactFormConfigured: boolean = formsConfig.contactEndpoint.startsWith("https://");
export const isPrivacyFormConfigured: boolean = formsConfig.privacyEndpoint.startsWith("https://");
