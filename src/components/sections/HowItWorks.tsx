import Floaters from "@/components/ui/Floaters";
import Reveal from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { steps, outcomeNote } from "@/lib/content";

export default function HowItWorks() {
  return (
    <Section labelledBy="how-title" decor={<Floaters items={[{ k: "list", x: "92%", y: "6%", s: 48, d: 14, tone: "o" }, { k: "chat", x: "2%", y: "80%", s: 46, d: 16, delay: 1 }, { k: "plus", x: "60%", y: "92%", s: 22, d: 8 }]} />}>
      <SectionHeading id="how-title" title="Getting Assistance Is Simple" />
      <ol className="relative mt-12 grid gap-5 md:grid-cols-3">
        <svg aria-hidden viewBox="0 0 100 2" preserveAspectRatio="none" className="absolute left-[16%] right-[16%] top-[-18px] hidden h-1 w-[68%] md:block">
          <line x1="0" y1="1" x2="100" y2="1" stroke="#F47B20" strokeWidth="1" strokeDasharray="2 2" vectorEffect="non-scaling-stroke" className="dash-flow" opacity=".7" />
        </svg>
        {steps.map((s, i) => (
          <Reveal as="li" key={s.n} delay={i * 140} className="rounded-lg border border-line bg-card p-6">
            <span className="inline-flex size-10 items-center justify-center rounded-full border border-accent/50 text-sm font-semibold tracking-wider text-accent">{s.n}</span>
            <h3 className="mt-4 text-xl font-semibold text-fg">{s.title}</h3>
            <p className="mt-2 text-[15px] text-fg-2">{s.body}</p>
          </Reveal>
        ))}
      </ol>
      <p className="mt-8 max-w-3xl text-sm text-muted">{outcomeNote}</p>
      <div className="mt-8"><ButtonLink href="/contact">Speak With Our Team</ButtonLink></div>
    </Section>
  );
}
