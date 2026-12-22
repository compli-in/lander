import { TopNav } from "@/components/TopNav";
import { Hero } from "@/components/Hero";
import { Ledger } from "@/components/Ledger";
import { Platform } from "@/components/Platform";
import { Bento } from "@/components/Bento";
import { CallToAction, Faq } from "@/components/Faq";
import { faqs } from "@/data/faq";
import { EarlyAccessForm } from "@/components/EarlyAccessForm";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Compli",
  url: "https://compli.in",
  description: "The agentic compliance platform built in India. A knowledge graph of your company with AI agents working on it, covering the DPDP Act, CERT-In, ISO 27001 and SOC 2.",
  foundingDate: "2026",
  sameAs: [],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Compli",
  url: "https://compli.in",
  description: "India's agentic compliance platform.",
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Compli",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: "Agentic compliance automation. A knowledge graph of your company, with AI agents that find gaps, draft fixes and gather proof for the DPDP Act, CERT-In, ISO 27001 and SOC 2.",
  offers: { "@type": "Offer", availability: "https://schema.org/InStock", price: "0", priceCurrency: "INR" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f5f2ea] text-[#15140f]">
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />
      <JsonLd data={softwareSchema} />
      <JsonLd data={faqSchema} />
      <TopNav />
      <main>
        <Hero />
        <Ledger />
        <Platform />
        <Bento />
        <CallToAction title="Getting started takes one read-only connection" />
        <Faq />
        <section className="relative overflow-hidden border-t border-[#d6cebf] bg-[#f5f2ea] px-4 py-20 sm:px-6 sm:py-24">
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
