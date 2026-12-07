import PageHero from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { CallCta } from "@/components/ui/Phone";
import { pageMeta } from "@/lib/seo";
import { services, independenceNote } from "@/lib/content";

export const metadata = pageMeta({
  title: "About Shopping Support | Independent Shopping Assistance",
  description: "Learn about Shopping Support, an independent assistance service helping consumers understand online shopping processes and locate relevant resources.",
  path: "/about",
});

const h2 = "text-2xl font-semibold tracking-tight text-fg sm:text-3xl";
const p = "mt-4 text-lg text-fg-2";

export default function About() {
  return (
    <>
      <PageHero crumb="About Us" path="/about" title="About Shopping Support"
        intro="Shopping Support is an independent assistance service focused on helping consumers better understand common online shopping processes and locate relevant information resources." />
      <Section>
        <div className="mx-auto max-w-3xl space-y-14">
          <div>
            <h2 className={h2}>Who We Are</h2>
            <p className={p}>Shopping Support is an independently operated business. We provide general, informational guidance to people who have questions about shopping online.</p>
            <p className={p}>{independenceNote} We do not represent third-party retailers or marketplaces, and nothing on this website should be read as an official statement from any of them.</p>
          </div>
          <div>
            <h2 className={h2}>Our Approach</h2>
            <p className={p}>We aim to explain things plainly. When you get in touch, we listen to your question, explain how the relevant process generally works, and point you to the types of resources where official information is published, so you can decide what to do next.</p>
            <p className={p}>We never ask for passwords, verification codes or payment details, and we do not log into customer accounts.</p>
          </div>
          <div>
            <h2 className={h2}>What We Help With</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {services.map((s) => (
                <li key={s.slug} className="flex items-center gap-3 rounded-md border border-line bg-card px-4 py-3 text-[15px] text-fg-2">
                  <s.icon aria-hidden className="size-5 shrink-0 text-accent" strokeWidth={1.75} />{s.title}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-fg-2">Read the details on our <a className="text-fg underline underline-offset-4" href="/services">Services page</a>.</p>
          </div>
          <div>
            <h2 className={h2}>Our Commitment to Transparency</h2>
            <p className={p}>We are committed to describing our service accurately. Our assistance is informational and does not guarantee any outcome from a third party. We cannot access accounts, process payments or refunds, cancel or modify purchases, or control deliveries.</p>
            <p className={p}>Our <a className="text-fg underline underline-offset-4" href="/disclaimer">Disclaimer</a> and <a className="text-fg underline underline-offset-4" href="/advertiser-disclosure">Advertiser Disclosure</a> explain our independent status in more detail.</p>
          </div>
          <div className="rounded-lg border border-line bg-card p-8">
            <h2 className={h2}>Contact Our Team</h2>
            <p className="mt-3 text-fg-2">Have a general shopping question? Reach out and we will explain what guidance is available.</p>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
              <ButtonLink href="/contact">Contact Shopping Support</ButtonLink>
              <CallCta label="Speak With Our Team" />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
