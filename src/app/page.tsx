import { faqs } from "@/data/faq";
import { HomePage } from "@/components/home/HomePage";
import JsonLd from "@/components/JsonLd";
import { socialLinks } from "@/data/social";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Compli",
  url: "https://compli.in",
  description: "Security compliance, built in India. Our AI collects audit evidence from your tools, and our specialists help you fix gaps and write the policies your business needs. Covers the DPDP Act, CERT-In, RBI, SEBI CSCRF, ISO 27001, SOC 2, PCI DSS, GDPR and HIPAA.",
  logo: "https://compli.in/brand/compli-ink.svg",
  email: "hello@compli.in",
  foundingDate: "2026",
  areaServed: "IN",
  // Search engines and AI answers use these to confirm who the company is. Edit src/data/social.ts.
  sameAs: socialLinks.map((s) => s.href),
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Compli",
  url: "https://compli.in",
  inLanguage: "en-IN",
  description: "Security compliance, built in India.",
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Compli",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: "https://compli.in",
  description: "AI agents collect audit evidence from your tools and draft fixes for a named person to approve, with specialists to help close the gaps. Covers the DPDP Act, CERT-In, RBI, SEBI CSCRF, ISO 27001, SOC 2, PCI DSS, GDPR and HIPAA.",
  offers: { "@type": "Offer", availability: "https://schema.org/InStock", price: "0", priceCurrency: "INR" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
};

export default function Home() {
  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />
      <JsonLd data={softwareSchema} />
      <JsonLd data={faqSchema} />
      <HomePage />
    </>
  );
}
