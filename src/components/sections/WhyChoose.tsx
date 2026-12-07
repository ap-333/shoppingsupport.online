import Floaters from "@/components/ui/Floaters";
import Reveal from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Container";
import { features } from "@/lib/content";

export default function WhyChoose() {
  return (
    <Section tone="alt" labelledBy="why-title" decor={<Floaters items={[{ k: "check", x: "94%", y: "5%", s: 46, d: 14, tone: "o" }, { k: "headset", x: "1%", y: "88%", s: 48, d: 16, delay: 1.2 }, { k: "dots", x: "80%", y: "86%", s: 60, d: 6 }]} />}>
      <SectionHeading id="why-title" title="Independent Guidance. Clear Communication." />
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <Reveal as="li" key={f.title} delay={i * 90} className="rounded-lg border border-line bg-card p-6">
            <f.icon aria-hidden className="size-6 text-accent" strokeWidth={1.5} />
            <h3 className="mt-5 text-lg font-semibold text-fg">{f.title}</h3>
            <p className="mt-2 text-[15px] text-fg-2">{f.body}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
