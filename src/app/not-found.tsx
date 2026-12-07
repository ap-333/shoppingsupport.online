import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: { absolute: "Page Not Found | Shopping Support" }, robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Error 404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-fg sm:text-5xl">We couldn&rsquo;t find that page</h1>
        <p className="mt-5 max-w-xl text-lg text-fg-2">The page may have moved or the address may be mistyped. Try one of these instead.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/">Back to Home</ButtonLink>
          <ButtonLink href="/services" variant="secondary">Explore Our Services</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">Contact Shopping Support</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
