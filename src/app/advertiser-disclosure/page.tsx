import LegalPage, { type LegalSection } from "@/components/ui/LegalPage";
import { pageMeta } from "@/lib/seo";
import { businessConfig } from "@/config/business";

export const metadata = pageMeta({
  title: "Advertiser Disclosure | Shopping Support",
  description: "How Shopping Support advertises its independent services and how advertisements relate to our independent status.",
  path: "/advertiser-disclosure",
});

const sections: LegalSection[] = [
  { id: "independent", title: "We Operate Independently", body: (<p>{businessConfig.name} operates independently. We are not part of, and are not paid or directed by, any retailer or marketplace.</p>) },
  { id: "advertising", title: "How We Advertise", body: (<p>We may use advertisements to promote this Website. Search engines and advertising networks may display our advertisements alongside search results or on other websites. We do not control where or when an ad network shows them.</p>) },
  { id: "accuracy", title: "Our Responsibility", body: (<p>We are responsible for representing our services accurately in our advertising and on this Website. Our ads are intended to describe independent, informational guidance only.</p>) },
  { id: "no-affiliation", title: "No Implied Affiliation", body: (<p>Our advertisements do not imply any affiliation with, endorsement by or authorization from any third-party company. If an ad appears to suggest otherwise, it is not accurate; please <a href="/contact">tell us</a>.</p>) },
  { id: "trademarks", title: "Third-Party Names", body: (<p>Where third-party brand names are mentioned descriptively, they remain the property of their respective owners.</p>) },
  { id: "privacy", title: "Advertising and Privacy", body: (<p>See our <a href="/privacy-policy">Privacy Policy</a> and <a href="/do-not-sell">privacy request page</a> for how advertising-related technologies are used and the choices available to you.</p>) },
];

export default function Page() {
  return <LegalPage crumb="Advertiser Disclosure" path="/advertiser-disclosure" title="Advertiser Disclosure" intro="How and why you may see our advertising." sections={sections} />;
}
