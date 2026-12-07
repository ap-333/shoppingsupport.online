import Floaters from "@/components/ui/Floaters";
import Reveal from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { services } from "@/lib/content";

export default function ServiceCards() {
  return (
    <Section tone="alt" labelledBy="services-title" decor={<Floaters items={[{ k: "box", x: "93%", y: "4%", s: 46, d: 14, tone: "o" }, { k: "dots", x: "62%", y: "3%", s: 60, d: 6 }, { k: "ring", x: "88%", y: "90%", s: 70, d: 16 }]} />}>
      <SectionHeading id="services-title" title="Shopping Assistance for Everyday Questions" copy="Get guidance across common online shopping and purchase-related processes." />
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal as="li" key={s.slug} delay={(i % 3) * 90} className="rounded-lg border border-line bg-card p-6 transition-colors hover:border-accent-2">
            <span className="grid size-11 place-items-center rounded-md border border-line bg-elevated text-accent">
              <s.icon aria-hidden className="size-5" strokeWidth={1.75} />
            </span>
            <h3 className="mt-5 text-lg font-semibold text-fg">{s.title}</h3>
            <p className="mt-2 text-[15px] text-fg-2">{s.short}</p>
          </Reveal>
        ))}
      </ul>
      <div className="mt-10"><ButtonLink href="/services" variant="secondary">Get Shopping Guidance</ButtonLink></div>
    </Section>
  );
}
