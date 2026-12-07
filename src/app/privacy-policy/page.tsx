import Link from "next/link";
import LegalPage, { type LegalSection } from "@/components/ui/LegalPage";
import { pageMeta } from "@/lib/seo";
import { businessConfig, legalConfig } from "@/config/business";
import { isAnalyticsEnabled } from "@/config/analytics";

export const metadata = pageMeta({
  title: "Privacy Policy | Shopping Support",
  description: "How Shopping Support collects, uses, shares and protects personal information, and the choices available to you.",
  path: "/privacy-policy",
});

const sections: LegalSection[] = [
  { id: "introduction", title: "Introduction", body: (<>
    <p>This Privacy Policy explains how {businessConfig.name} (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;), operated by {legalConfig.operatorName}, handles personal information collected through {businessConfig.domain} (the &ldquo;Website&rdquo;).</p>
    <p>{businessConfig.name} is an independent assistance service providing general guidance about online shopping. We are not affiliated with any retailer or marketplace. Please read this policy together with our <Link href="/terms-and-conditions">Terms and Conditions</Link> and <Link href="/disclaimer">Disclaimer</Link>.</p>
  </>) },
  { id: "information-we-collect", title: "Information We Collect", body: (<>
    <p>We collect only the information needed to operate the Website and respond to inquiries. Depending on how you interact with us, this may include:</p>
    <ul><li>Contact details you provide, such as your name and email address.</li><li>The content of messages and requests you send us.</li><li>Information about your inquiry category and your consent choices.</li><li>Technical information collected automatically when you visit (see below).</li><li>If you contact us by telephone, the number you call from and information you choose to share during the call.</li></ul>
    <p><strong>We do not ask for, and you should not send, passwords, payment card numbers, one-time verification codes or other sensitive account information.</strong></p>
  </>) },
  { id: "contact-forms", title: "Information Submitted Through Contact Forms", body: (<>
    <p>When you submit a contact form or privacy request form, we receive the name, email address, category and message you enter. We use it to respond to you and to keep a record of your request. Submission of the form requires your consent, which you give by ticking the consent checkbox.</p>
    <p>Forms are only delivered once our email delivery service is configured. When it is not, the form says so and nothing is transmitted.</p>
  </>) },
  { id: "technical-information", title: "Automatically Collected Technical Information", body: (<>
    <p>Like most websites, our hosting infrastructure may automatically record technical information such as IP address, browser type, device type, referring page, pages visited and timestamps. This is used to deliver the Website, keep it secure, prevent abuse and diagnose problems.</p>
  </>) },
  { id: "cookies", title: "Cookies and Similar Technologies", body: (<>
    <p>The Website itself uses only technologies necessary for it to function, including local storage that remembers your cookie choice if one is offered.</p>
    {isAnalyticsEnabled ? (<>
      <p>With your permission only, we also use Google measurement and advertising technologies (such as the Google tag) to understand how the Website is used and to measure the performance of our advertising. These are not loaded unless you accept. You can change your choice at any time using &ldquo;Cookie Preferences&rdquo; in the footer.</p>
    </>) : (<>
      <p>At the time of writing, no analytics, advertising or tracking technologies are active on the Website. If we enable them, we will update this policy and request your consent before they load where required.</p>
    </>)}
    <p>You can also control cookies through your browser settings, and enable browser-based opt-out signals such as Global Privacy Control where available.</p>
  </>) },
  { id: "how-used", title: "How Information Is Used", body: (<>
    <ul><li>To respond to your inquiries and requests.</li><li>To operate, secure and improve the Website.</li><li>To prevent spam, fraud and misuse.</li><li>To comply with legal obligations and enforce our terms.</li><li>Where you have consented, to measure and improve our advertising.</li></ul>
  </>) },
  { id: "sharing", title: "Information Sharing", body: (<>
    <p>We do not sell personal information for money. We share information only with service providers that help us run the Website and respond to you (for example hosting and email delivery providers), where required by law, or to protect our rights and users. Service providers may use the information only to perform services for us.</p>
    {isAnalyticsEnabled && <p>If you consent to advertising measurement, data collected by Google technologies may be considered a &ldquo;sale&rdquo; or &ldquo;sharing&rdquo; for cross-context behavioral advertising under some state laws. See Section 13 to opt out.</p>}
  </>) },
  { id: "third-party", title: "Third-Party Services", body: (<>
    <p>The Website may use third-party providers for hosting, email delivery{isAnalyticsEnabled ? " and Google measurement and advertising services" : ""}. Those providers have their own privacy practices, which we do not control. The Website may also link to third-party sites; we are not responsible for their content or privacy practices.</p>
  </>) },
  { id: "retention", title: "Data Retention", body: (<>
    <p>We keep personal information only as long as needed for the purposes described here, including to resolve inquiries, meet legal and accounting obligations and resolve disputes. When it is no longer needed, we delete or de-identify it.</p>
  </>) },
  { id: "security", title: "Data Security", body: (<>
    <p>We use reasonable administrative and technical measures to protect personal information, including encrypted connections. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.</p>
  </>) },
  { id: "children", title: "Children’s Privacy", body: (<>
    <p>The Website is not directed to children under 13, and we do not knowingly collect their personal information. If you believe a child has provided us information, contact us and we will delete it.</p>
  </>) },
  { id: "state-rights", title: "US State Privacy Rights", body: (<>
    <p>Depending on where you live, you may have rights regarding your personal information, which may include the right to know or access it, correct it, delete it, and opt out of certain sharing or targeted advertising, and the right not to be discriminated against for exercising these rights. These rights vary by state and are subject to exceptions and verification.</p>
    <p>To make a request, use our <Link href="/do-not-sell">privacy request page</Link> or contact us below. We will verify and respond within the time required by applicable law.</p>
  </>) },
  { id: "do-not-sell", title: "Do Not Sell or Share Personal Information", body: (<>
    <p>{isAnalyticsEnabled ? "Because we use advertising measurement technologies with your consent, you may opt out of any sale or sharing of your information by declining cookies, using Cookie Preferences in the footer, or submitting a request." : "We do not sell personal information for money and do not currently use cross-context behavioral advertising technologies on the Website."} You can submit a request at any time on our <Link href="/do-not-sell">Do Not Sell or Share My Personal Information</Link> page.</p>
  </>) },
  { id: "changes", title: "Changes to This Policy", body: (<>
    <p>We may update this policy from time to time. The &ldquo;Last updated&rdquo; date above shows when it last changed. Material changes will be reflected on this page.</p>
  </>) },
  { id: "contact", title: "Contact Information", body: (<>
    <p>Privacy questions or requests: <strong>{legalConfig.privacyContactEmail}</strong>. Operator: {legalConfig.operatorName}. Address: {businessConfig.address}.</p>
  </>) },
];

export default function Page() {
  return <LegalPage crumb="Privacy Policy" path="/privacy-policy" title="Privacy Policy" intro="How we handle your information, in plain language." sections={sections} />;
}
