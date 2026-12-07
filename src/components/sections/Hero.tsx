import Floaters from "@/components/ui/Floaters";
import HeroScene from "./HeroScene";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { CallCta } from "@/components/ui/Phone";
import { independenceNote } from "@/lib/content";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-line">
      <Floaters items={[
        { k: "tag", x: "95%", y: "44%", s: 46, d: 18, delay: 0.5, tone: "o" },
        { k: "truck", x: "46%", y: "5%", s: 44, d: 10, delay: 1.5 },
        { k: "ring", x: "50%", y: "78%", s: 90, d: 20, tone: "o" },
        { k: "plus", x: "97%", y: "70%", s: 20, d: 8, delay: 2 },
        { k: "dots", x: "1%", y: "92%", s: 64, d: 6 },
        { k: "receipt", x: "93%", y: "6%", s: 46, d: 14, delay: 2.5, tone: "o" },
        { k: "search", x: "93%", y: "90%", s: 44, d: 16, delay: 1 },
      ]} />
      <Container className="relative z-10 grid items-center gap-14 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-accent-2">Independent Shopping Assistance</p>
          <h1 id="hero-title" className="text-[clamp(2rem,1.2rem+4.4vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-fg">
            Need Help Navigating Online Shopping?
          </h1>
          <p className="mt-6 max-w-xl text-lg text-fg-2">
            Online shopping can sometimes come with questions. Get independent guidance for common purchase-related inquiries, order information, delivery resources and shopping processes.
          </p>
          <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <CallCta label="Call for Assistance" note />
            <ButtonLink href="/services" variant="secondary">Explore Our Services</ButtonLink>
          </div>
          <p className="mt-8 max-w-xl border-l border-line pl-4 text-sm text-muted">{independenceNote}</p>
        </div>
        <HeroScene />
      </Container>
    </section>
  );
}
