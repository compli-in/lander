import { TopNav } from "@/components/TopNav";
import { Hero } from "@/components/Hero";
import { Scenario } from "@/components/Scenario";
import { Platform } from "@/components/Platform";
import { Agents } from "@/components/Agents";
import { Trust } from "@/components/Trust";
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
  "@context": "https://schema.org", "@type": "WebSite", name: "Compli", url: "https://compli.in",
  description: "India's agentic compliance platform.",
};

const softwareSchema = {
  "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Compli",
  applicationCategory: "BusinessApplication", operatingSystem: "Web",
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
    <div className="min-h-screen bg-[color:var(--bg)]">
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />
      <JsonLd data={softwareSchema} />
      <JsonLd data={faqSchema} />
      <TopNav />
      <main>
        <Hero />
        <Scenario />
        <CallToAction title="This is an ordinary night in Compli." body="Connect a read-only cloud role and see what your own graph finds by tomorrow morning." />
        <Platform />
        <Agents />
        <Trust />
        <Faq />
        <section className="border-t border-[color:var(--hair)] bg-[color:var(--bg)] px-6 py-28"><EarlyAccessForm /></section>
      </main>
      <Footer />
    </div>
  );
}
