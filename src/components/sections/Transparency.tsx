import Floaters from "@/components/ui/Floaters";
import { Check, X } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Container";
import { canHelp, cannotDo } from "@/lib/content";

export default function Transparency() {
  return (
    <Section id="what-we-do" labelledBy="transparency-title" decor={<Floaters items={[{ k: "card", x: "93%", y: "6%", s: 46, d: 14 }, { k: "nav", x: "1%", y: "90%", s: 44, d: 14, tone: "o" }]} />}>
      <SectionHeading id="transparency-title" title="What Our Assistance Includes" copy="We believe you should know exactly what our service can and cannot do before you get in touch." />
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        <div className="rounded-lg border border-line bg-card p-7">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-fg"><Check aria-hidden className="size-5 text-success" /> We Can Help With</h3>
          <ul className="mt-5 space-y-3">
            {canHelp.map((t) => <li key={t} className="flex gap-3 text-[15px] text-fg-2"><Check aria-hidden className="mt-1 size-4 shrink-0 text-success" />{t}</li>)}
          </ul>
        </div>
        <div className="rounded-lg border border-line bg-card p-7">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-fg"><X aria-hidden className="size-5 text-accent-2" /> What We Do Not Do</h3>
          <ul className="mt-5 space-y-3">
            {cannotDo.map((t) => <li key={t} className="flex gap-3 text-[15px] text-fg-2"><X aria-hidden className="mt-1 size-4 shrink-0 text-accent-2" />{t}</li>)}
          </ul>
        </div>
      </div>
    </Section>
  );
}
