import Ticker from "@/components/sections/Ticker";
import Hero from "@/components/sections/Hero";
import Intro from "@/components/sections/Intro";
import ServiceCards from "@/components/sections/ServiceCards";
import HowItWorks from "@/components/sections/HowItWorks";
import WhyChoose from "@/components/sections/WhyChoose";
import Transparency from "@/components/sections/Transparency";
import FaqPreview from "@/components/sections/FaqPreview";
import FinalCta from "@/components/sections/FinalCta";
import JsonLd from "@/components/ui/JsonLd";
import { pageMeta } from "@/lib/seo";
import { homeFaqs } from "@/lib/content";

export const metadata = pageMeta({
  title: "Shopping Support | Independent Online Shopping Assistance",
  description: "Get independent guidance for online shopping inquiries, purchase-related questions, order information and delivery resources.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Intro />
      <ServiceCards />
      <HowItWorks />
      <WhyChoose />
      <Transparency />
      <FaqPreview />
      <FinalCta />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: homeFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }} />
    </>
  );
}
