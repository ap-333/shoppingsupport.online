import { Mail, Phone } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Container";
import { CallCta, PhoneText } from "@/components/ui/Phone";
import InquiryForm from "@/components/ui/InquiryForm";
import { pageMeta } from "@/lib/seo";
import { formsConfig, isContactFormConfigured } from "@/config/forms";
import { businessConfig, emailHref, isAddressConfigured } from "@/config/business";
import { independenceNote } from "@/lib/content";

export const metadata = pageMeta({
  title: "Contact Shopping Support | Customer Assistance",
  description: "Contact Shopping Support's independent assistance team with a general online shopping question.",
  path: "/contact",
});

export default function Contact() {
  return (
    <>
      <PageHero crumb="Contact" path="/contact" title="Get in Touch With Shopping Support"
        intro="Have a general online shopping question? Contact our independent assistance team to learn more about available guidance." />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <aside aria-labelledby="contact-info" className="space-y-8">
            <h2 id="contact-info" className="text-2xl font-semibold tracking-tight text-fg">Contact information</h2>
            <div className="flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-md border border-line bg-elevated text-accent"><Phone aria-hidden className="size-5" /></span>
              <div>
                <p className="text-sm text-muted">Phone</p>
                <p className="text-lg font-medium text-fg"><PhoneText /></p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-md border border-line bg-elevated text-accent"><Mail aria-hidden className="size-5" /></span>
              <div>
                <p className="text-sm text-muted">Email</p>
                <p className="break-all text-lg font-medium text-fg">{emailHref ? <a href={emailHref} className="hover:text-white">{businessConfig.email}</a> : businessConfig.email}</p>
              </div>
            </div>
            {isAddressConfigured && <p className="text-fg-2">{businessConfig.address}</p>}
            <CallCta label="Call for Assistance" note />
            <p className="border-l border-line pl-4 text-sm text-muted">{independenceNote}</p>
          </aside>
          <div className="rounded-lg border border-line bg-card p-6 sm:p-9">
            <h2 className="mb-6 text-2xl font-semibold tracking-tight text-fg">Send us a message</h2>
            <InquiryForm kind="contact" endpoint={isContactFormConfigured ? formsConfig.contactEndpoint : ""} submitLabel="Contact Shopping Support"
              categoryLabel="Inquiry Category" messageLabel="Message" />
          </div>
        </div>
      </Section>
    </>
  );
}
