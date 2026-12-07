import LegalPage, { type LegalSection } from "@/components/ui/LegalPage";
import { pageMeta } from "@/lib/seo";
import { businessConfig } from "@/config/business";

export const metadata = pageMeta({
  title: "Disclaimer | Shopping Support",
  description: "Important disclosures about Shopping Support's independent status, service limitations and the informational nature of our guidance.",
  path: "/disclaimer",
});

const sections: LegalSection[] = [
  { id: "independent", title: "Independent Business Status", body: (<p>{businessConfig.name} is an independently operated business providing general shopping guidance.</p>) },
  { id: "no-affiliation", title: "No Official Marketplace Affiliation", body: (<p>We are not affiliated with, authorized by, or an official service of any retailer, online marketplace or shopping platform, and we are not a customer service department of any of them.</p>) },
  { id: "no-endorsement", title: "No Endorsement or Sponsorship", body: (<p>No retailer, marketplace or other third party endorses or sponsors us. Any mention of third-party concepts on this Website is generic and descriptive only.</p>) },
  { id: "no-access", title: "No Direct Account Access", body: (<p>We do not access, log into or control any customer account, and we never request passwords or verification codes.</p>) },
  { id: "no-payments", title: "No Payment or Refund Processing", body: (<p>We do not take payments for third-party purchases, issue refunds or credits, or hold customer funds.</p>) },
  { id: "no-control", title: "No Control Over Third-Party Orders", body: (<p>We cannot cancel, change, expedite or otherwise control orders or deliveries. Only the seller, platform or carrier can.</p>) },
  { id: "no-guarantee", title: "No Guarantee of Results", body: (<p>We do not guarantee any particular result or outcome from any third party.</p>) },
  { id: "informational", title: "Informational Nature of Assistance", body: (<p>Everything we provide is general information and is not legal, financial or professional advice. Verify details with the relevant seller or platform before acting.</p>) },
  { id: "third-party-sites", title: "Third-Party Website Disclaimer", body: (<p>Links and references to third-party websites are for convenience. We do not control or endorse them and are not responsible for their content or practices.</p>) },
  { id: "trademarks", title: "Trademark Ownership", body: (<p>All third-party trademarks, names and logos are the property of their respective owners. We do not use them and claim no rights in them.</p>) },
];

export default function Page() {
  return <LegalPage crumb="Disclaimer" path="/disclaimer" title="Disclaimer" intro="What Shopping Support is, and what it is not."
    callout="Shopping Support is an independent third-party assistance service. It does not represent, operate, or act on behalf of any retailer or online marketplace." sections={sections} />;
}
