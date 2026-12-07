import Link from "next/link";
import LegalPage, { type LegalSection } from "@/components/ui/LegalPage";
import { pageMeta } from "@/lib/seo";
import { businessConfig, legalConfig } from "@/config/business";

export const metadata = pageMeta({
  title: "Terms and Conditions | Shopping Support",
  description: "The terms that apply when you use the Shopping Support website and independent shopping guidance.",
  path: "/terms-and-conditions",
});

const sections: LegalSection[] = [
  { id: "acceptance", title: "Acceptance of Terms", body: (<p>By accessing or using {businessConfig.domain} or contacting {businessConfig.name} (operated by {legalConfig.operatorName}), you agree to these Terms and Conditions and our <Link href="/privacy-policy">Privacy Policy</Link>. If you do not agree, please do not use the Website.</p>) },
  { id: "independent", title: "Nature of Independent Services", body: (<p>{businessConfig.name} is an independent third-party assistance service. We are not a retailer, marketplace, or an authorized representative of any retailer or marketplace, and we are not affiliated with, endorsed by or sponsored by any of them. See our <Link href="/disclaimer">Disclaimer</Link>.</p>) },
  { id: "scope", title: "Service Scope", body: (<>
    <p>Our services consist of general, informational guidance, including:</p>
    <ul><li>Online shopping guidance and purchase process guidance.</li><li>Order information and delivery information guidance.</li><li>Marketplace navigation and general shopping inquiries.</li></ul>
  </>) },
  { id: "limitations", title: "Service Limitations", body: (<>
    <p>We do not and cannot: access your accounts on any platform; request or use your passwords or verification codes; process payments or refunds; cancel or modify purchases; control or change deliveries; or contact third parties on your behalf with any authority. Only the seller or platform you transacted with can take those actions.</p>
  </>) },
  { id: "responsibilities", title: "User Responsibilities", body: (<ul><li>Provide accurate information in your inquiries.</li><li>Do not share passwords, payment card details, verification codes or other sensitive credentials with us.</li><li>Make your own decisions about any action you take with a third party.</li><li>Use the Website lawfully and in line with these terms.</li></ul>) },
  { id: "prohibited", title: "Prohibited Activities", body: (<ul><li>Using the Website for unlawful, fraudulent or deceptive purposes.</li><li>Submitting false or misleading information or impersonating another person.</li><li>Attempting to disrupt, probe or gain unauthorized access to the Website.</li><li>Sending spam, malware or automated submissions.</li><li>Scraping or copying content in violation of these terms.</li></ul>) },
  { id: "third-party", title: "Third-Party Platforms and Websites", body: (<p>The Website may reference or link to third-party platforms and resources. We do not control them and are not responsible for their content, policies, availability or actions. Your dealings with third parties are solely between you and them, and their terms apply.</p>) },
  { id: "ip", title: "Intellectual Property", body: (<p>The Website&rsquo;s content, design and wordmark are owned by or licensed to {businessConfig.name} and protected by law. You may view and print content for personal, non-commercial use. All third-party names and marks belong to their respective owners.</p>) },
  { id: "liability", title: "Limitation of Liability", body: (<>
    <p>The Website and guidance are provided &ldquo;as is&rdquo; and &ldquo;as available,&rdquo; without warranties of any kind to the fullest extent permitted by law. To the fullest extent permitted by law, {businessConfig.name} and its operators will not be liable for any indirect, incidental, special, consequential or punitive damages, or for any loss arising from your dealings with third parties, and our total liability for any claim relating to the Website or guidance is limited to the greater of amounts you paid us for the specific service (if any) or one hundred US dollars.</p>
    <p>Some jurisdictions do not allow certain limitations, so parts of this section may not apply to you.</p>
  </>) },
  { id: "no-guarantee", title: "No Guarantee of Third-Party Outcomes", body: (<p>Our guidance is informational. We do not guarantee any outcome from a retailer, marketplace, carrier, payment provider or any other third party, including refunds, replacements, cancellations or delivery results.</p>) },
  { id: "changes", title: "Changes to Services", body: (<p>We may modify, suspend or discontinue any part of the Website or our services, and update these terms, at any time. Updated terms apply from the &ldquo;Last updated&rdquo; date shown. Continued use means you accept them.</p>) },
  { id: "governing-law", title: "Governing Law", body: (<p>These terms are governed by the laws of {legalConfig.governingLaw}, without regard to conflict-of-law rules, and subject to any mandatory consumer protections that apply where you live.</p>) },
  { id: "contact", title: "Contact Information", body: (<p>Questions about these terms: {businessConfig.email}. Address: {businessConfig.address}.</p>) },
];

export default function Page() {
  return <LegalPage crumb="Terms and Conditions" path="/terms-and-conditions" title="Terms and Conditions" intro="Please read these terms before using our website or guidance." sections={sections} />;
}
