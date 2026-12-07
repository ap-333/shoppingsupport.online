import PageHero from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { CallCta } from "@/components/ui/Phone";
import JsonLd from "@/components/ui/JsonLd";
import { pageMeta } from "@/lib/seo";
import { faqs, faqCategories } from "@/lib/content";
import FaqSearch from "./FaqSearch";

export const metadata = pageMeta({
  title: "Shopping Support FAQs | Online Shopping Guidance",
  description: "Answers about what Shopping Support does and does not do, including account limitations, privacy and the independent nature of our guidance.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <PageHero crumb="FAQ" path="/faq" title="Frequently Asked Questions"
        intro="Clear answers about our independent guidance, what we can help with, and what we cannot do." />
      <Section>
        <div className="mx-auto max-w-3xl">
          <FaqSearch faqs={faqs} categories={faqCategories} />
          <div className="mt-16 rounded-lg border border-line bg-card p-8">
            <h2 className="text-2xl font-semibold tracking-tight text-fg">Still have a question?</h2>
            <p className="mt-3 text-fg-2">Our team can explain the guidance available for your general shopping question.</p>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
              <ButtonLink href="/contact">Contact Shopping Support</ButtonLink>
              <CallCta label="Speak With Our Team" />
            </div>
          </div>
        </div>
      </Section>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }} />
    </>
  );
}
