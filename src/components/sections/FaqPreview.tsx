import { Section, SectionHeading } from "@/components/ui/Container";
import Accordion from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { homeFaqs } from "@/lib/content";

export default function FaqPreview() {
  return (
    <Section tone="alt" labelledBy="faq-title">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading id="faq-title" title="Frequently Asked Questions" copy="Straight answers about what we do and do not do." />
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/faq" variant="secondary">View All FAQs</ButtonLink>
            <ButtonLink href="/contact">Contact Shopping Support</ButtonLink>
          </div>
        </div>
        <Accordion items={homeFaqs.map(({ q, a }) => ({ q, a }))} />
      </div>
    </Section>
  );
}
