import Floaters from "@/components/ui/Floaters";
import Reveal from "@/components/ui/Reveal";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Container";

export default function Intro() {
  return (
    <Section labelledBy="intro-title" decor={<Floaters items={[{ k: "bag", x: "90%", y: "12%", s: 52, d: 14, tone: "o", m: true }, { k: "plus", x: "52%", y: "90%", s: 20, d: 8 }, { k: "arc", x: "78%", y: "68%", s: 80, d: 18 }]} />}>
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
        <SectionHeading id="intro-title" title="Your Independent Shopping Assistance Resource" />
        <div>
          <p className="text-lg text-fg-2">
            Shopping Support helps consumers navigate common online shopping questions through independent guidance and resource assistance. Whether you are trying to understand a purchase process, locate order information or identify relevant delivery resources, our aim is to make the next steps easier to understand.
          </p>
          <Link href="/services" className="mt-6 inline-flex min-h-11 items-center gap-2 font-medium text-fg underline decoration-line underline-offset-[6px] hover:decoration-accent">
            Learn About Our Services <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </Section>
  );
}
