import Floaters from "@/components/ui/Floaters";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { CallCta } from "@/components/ui/Phone";

export default function FinalCta() {
  return (
    <section aria-labelledby="final-cta-title" className="relative overflow-hidden py-16 sm:py-24">
      <Container className="relative z-10">
        <div className="relative overflow-hidden rounded-xl border border-line bg-card px-6 py-14 text-center sm:px-12">
          <Floaters items={[{ k: "bag", x: "4%", y: "10%", s: 50, d: 12, tone: "o", m: true }, { k: "headset", x: "90%", y: "12%", s: 50, d: 14, delay: 1 }, { k: "box", x: "7%", y: "70%", s: 44, d: 10, delay: 2 }, { k: "chat", x: "88%", y: "68%", s: 44, d: 12, tone: "o", delay: 1.5 }, { k: "ring", x: "22%", y: "40%", s: 60, d: 8 }, { k: "ring", x: "72%", y: "42%", s: 60, d: 8, tone: "o" }]} />
          <div className="relative z-10">
          <h2 id="final-cta-title" className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">Have a Shopping-Related Question?</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-fg-2">Get independent guidance and learn where to find relevant shopping resources.</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink href="/contact">Contact Our Team</ButtonLink>
            <CallCta label="Call for Assistance" />
            <ButtonLink href="/services" variant="secondary">Explore Our Services</ButtonLink>
          </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
