import LegalPage, { type LegalSection } from "@/components/ui/LegalPage";
import InquiryForm from "@/components/ui/InquiryForm";
import { pageMeta } from "@/lib/seo";
import { formsConfig, isPrivacyFormConfigured } from "@/config/forms";
import { businessConfig, legalConfig } from "@/config/business";
import { isAnalyticsEnabled } from "@/config/analytics";

export const metadata = pageMeta({
  title: "Do Not Sell or Share My Information | Shopping Support",
  description: "Submit a privacy request, including a request to opt out of the sale or sharing of personal information, to Shopping Support.",
  path: "/do-not-sell",
});

const sections: LegalSection[] = [
  { id: "rights", title: "Your Privacy Rights", body: (<>
    <p>Depending on your state of residence, you may have the right to know what personal information we hold, request correction or deletion, and opt out of the sale or sharing of personal information or targeted advertising. Which rights apply to you depends on the law of your state and on our actual practices.</p>
    <p>{isAnalyticsEnabled ? "We use advertising measurement technologies only with your consent. You can decline or withdraw consent using Cookie Preferences in the footer, and you may also submit the form below." : "We do not sell personal information for money and do not currently run advertising or tracking technologies on the Website. You may still submit a request below, and we will respond as required by applicable law."}</p>
  </>) },
  { id: "verification", title: "How We Verify Requests", body: (<p>We will match the name and email address in your request against information we hold. We may ask for limited additional information to confirm your identity. We will never ask for passwords, payment card numbers or verification codes. Authorized agents may submit requests on your behalf with proof of authorization.</p>) },
  { id: "response", title: "Response Expectations", body: (<p>We will confirm receipt and respond within the period required by applicable law, generally within 45 days, and will tell you if we need more time. If we cannot fulfill a request, we will explain why where permitted.</p>) },
  { id: "form", title: "Submit a Privacy Request", body: (<>
    <div className="not-prose rounded-lg border border-line bg-card p-6 sm:p-8">
      <InquiryForm kind="privacy" endpoint={isPrivacyFormConfigured ? formsConfig.privacyEndpoint : ""} submitLabel="Submit Privacy Request" categoryLabel="Request Category" messageLabel="Description of Your Request" />
    </div>
  </>) },
  { id: "contact", title: "Privacy Contact Details", body: (<p>Privacy contact: {legalConfig.privacyContactEmail}. Operator: {legalConfig.operatorName}. Address: {businessConfig.address}.</p>) },
];

export default function Page() {
  return <LegalPage crumb="Do Not Sell or Share" path="/do-not-sell" title="Do Not Sell or Share My Personal Information"
    intro="Exercise your privacy choices or make a privacy request." sections={sections} />;
}
