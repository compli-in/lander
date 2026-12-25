import { TopNav } from "@/components/TopNav";
import { Hero } from "@/components/Hero";
import { RoutingDiagram } from "@/components/RoutingDiagram";
import { Scenario } from "@/components/Scenario";
import { Platform } from "@/components/Platform";
import { Agents } from "@/components/Agents";
import { Trust } from "@/components/Trust";
import { CallToAction, Faq } from "@/components/Faq";
import { faqs } from "@/data/faq";
import { EarlyAccessForm } from "@/components/EarlyAccessForm";
import Footer from "@/components/Footer";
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
    <div className="min-h-screen bg-[#faf6ef] text-[#111113]">
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />
      <JsonLd data={softwareSchema} />
      <JsonLd data={faqSchema} />
      <TopNav />
      <main>
        <Hero />
        <RoutingDiagram />
        <Scenario />
        <Platform />
        <Agents />
        <Trust />
        <CallToAction title="Know what’s missing and what happens next." body="Connect a read-only role and see your first findings." />
        <Faq />
        <section className="relative overflow-hidden border-t border-[#e5dfd7] bg-[#faf6ef] px-4 py-20 sm:px-6 sm:py-24">
          <div
            className="halftone-dots pointer-events-none absolute inset-0 opacity-60"
            style={{
              maskImage: "radial-gradient(ellipse 65% 65% at 50% 50%, #000 10%, transparent 100%)",
              WebkitMaskImage: "radial-gradient(ellipse 65% 65% at 50% 50%, #000 10%, transparent 100%)",
            }}
            aria-hidden="true"
          />
          <EarlyAccessForm />
        </section>
      </main>
      <Footer />
    </div>
  );
}
