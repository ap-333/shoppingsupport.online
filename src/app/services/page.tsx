import PageHero from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { CallCta } from "@/components/ui/Phone";
import { pageMeta } from "@/lib/seo";
import { services, outcomeNote } from "@/lib/content";

export const metadata = pageMeta({
  title: "Online Shopping Assistance Services | Shopping Support",
  description: "Explore independent guidance on online shopping, order information, delivery resources, purchase processes and marketplace navigation.",
  path: "/services",
});

export default function Services() {
  return (
    <>
      <PageHero crumb="Services" path="/services" title="Online Shopping Assistance Services"
        intro="Explore the different types of independent guidance available through Shopping Support." meta={outcomeNote} />
      <Section>
        <ul className="mb-14 flex flex-wrap gap-2" aria-label="Jump to a service">
          {services.map((s) => (
            <li key={s.slug}><a href={`#${s.slug}`} className="inline-flex min-h-10 items-center rounded-md border border-line px-3.5 text-sm text-fg-2 hover:border-accent-2 hover:text-fg">{s.title}</a></li>
          ))}
        </ul>
        <div className="space-y-6">
          {services.map((s) => (
            <article key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-h`} className="scroll-mt-24 rounded-lg border border-line bg-card p-6 sm:p-9">
              <div className="flex items-center gap-4">
                <span className="grid size-12 place-items-center rounded-md border border-line bg-elevated text-accent"><s.icon aria-hidden className="size-6" strokeWidth={1.75} /></span>
                <h2 id={`${s.slug}-h`} className="text-2xl font-semibold tracking-tight text-fg">{s.title}</h2>
              </div>
              <div className="mt-6 grid gap-8 md:grid-cols-2">
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-accent-2">What it covers</h3>
                  <p className="mt-2 text-fg-2">{s.covers}</p>
                  <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-accent-2">Questions it can address</h3>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-fg-2">{s.questions.map((q) => <li key={q}>{q}</li>)}</ul>
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-accent-2">Please do not share</h3>
                  <p className="mt-2 text-fg-2">{s.avoid}</p>
                  <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-accent-2">Limitations</h3>
                  <p className="mt-2 text-fg-2">{s.limits}</p>
                </div>
              </div>
              <div className="mt-7 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
                <ButtonLink href="/contact">Get Shopping Guidance</ButtonLink>
                <CallCta label="Call for Assistance" />
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
