import type { Metadata } from "next";
import Link from "next/link";
import { GuidePage, type GuideFaq } from "@/components/GuidePage";

export const metadata: Metadata = {
  title: "DPDP Act compliance: duties, deadlines and software",
  description:
    "What the DPDP Act and DPDP Rules 2025 require of Indian companies, the 13 May 2027 deadline, the penalties, and how Compli tracks every duty with proof.",
  alternates: { canonical: "/dpdp-compliance" },
};

const faqs: GuideFaq[] = [
  {
    question: "When do companies have to comply with the DPDP Act?",
    answer:
      "The DPDP Rules 2025 were notified in November 2025 and start in phases. The rules on the Data Protection Board applied at once, consent manager registration followed after 12 months, and most duties on companies, including notice, consent, security safeguards, breach reporting and data principal rights, apply from 13 May 2027.",
  },
  {
    question: "What are the penalties under the DPDP Act?",
    answer:
      "Up to ₹250 crore for failing to take reasonable security safeguards, up to ₹200 crore each for failing to report a breach or for breaching the duties on children's data, up to ₹150 crore for breaching the extra duties of a Significant Data Fiduciary, and up to ₹50 crore for other breaches. The Data Protection Board sets the amount case by case.",
  },
  {
    question: "How fast must a personal data breach be reported under DPDP?",
    answer:
      "The company must tell the Data Protection Board and each affected person without delay, then send the Board a detailed report within 72 hours of becoming aware of the breach, covering what happened, the likely impact, what was done and who was told.",
  },
  {
    question: "Is ISO 27001 or SOC 2 enough for DPDP?",
    answer:
      "No. ISO 27001 and SOC 2 cover much of the security safeguards duty, but not notice, consent, purpose limitation, erasure, data principal rights, children's data or breach reporting to the Board. Compli maps shared controls once, so work done for ISO 27001 counts towards DPDP where it genuinely overlaps and the gaps stay visible.",
  },
  {
    question: "Does Compli give legal advice on DPDP?",
    answer:
      "No. Compli shows which DPDP requirements your systems and records meet, with the evidence for each, and drafts fixes for a named person to approve. Decisions that need a lawyer stay with your lawyer.",
  },
];

/**
 * Overview of the DPDP Act for buyers searching for DPDP compliance help.
 *
 * @returns The page.
 */
export default function DpdpCompliancePage() {
  return (
    <GuidePage
      path="/dpdp-compliance"
      title="DPDP Act compliance"
      lede="India's Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025 apply to any company that handles digital personal data of people in India. Most duties apply from 13 May 2027. Here is what they ask for, and how Compli tracks each one."
      updated="23 December 2026"
      faqs={faqs}
    >
      <section>
        <h2>Who it applies to</h2>
        <p>
          The Act applies to digital personal data processed in India, and to processing outside India when it is connected to offering goods or
          services to people in India. The company that decides why and how data is processed is the <strong>Data Fiduciary</strong> and carries
          the duties. Vendors that process data on its behalf are <strong>Data Processors</strong>; the Data Fiduciary stays responsible for
          them. The government can name some companies <strong>Significant Data Fiduciaries</strong>, which carry extra duties.
        </p>
      </section>

      <section>
        <h2>Deadlines</h2>
        <ul>
          <li><strong>November 2025:</strong> the DPDP Rules, 2025 were notified. Rules setting up the Data Protection Board applied at once.</li>
          <li><strong>November 2026:</strong> consent managers can register with the Board.</li>
          <li><strong>13 May 2027:</strong> the main duties on Data Fiduciaries apply, listed below.</li>
        </ul>
        <p>
          More detail is in our <Link href="/blog/dpdp-rules-2025-compliance-timeline">DPDP Rules 2025 timeline</Link>.
        </p>
      </section>

      <section>
        <h2>What a Data Fiduciary must do</h2>
        <ol>
          <li><strong>Give notice.</strong> A clear, standalone notice listing the data collected, why, and how to withdraw consent, exercise rights and complain to the Board.</li>
          <li><strong>Get valid consent, or rely on a listed legitimate use.</strong> Consent must be free, specific, informed and unambiguous, and withdrawing it must be as easy as giving it.</li>
          <li><strong>Limit use and erase.</strong> Use data only for the stated purpose and erase it once that purpose is served, unless a law requires keeping it. Some large e-commerce, gaming and social media platforms must erase data after a set period of inactivity, warning the person 48 hours before.</li>
          <li><strong>Take reasonable security safeguards.</strong> The Rules name encryption, masking or tokenisation, access control, logs kept for at least one year, monitoring, backups and contracts that bind processors to the same standard.</li>
          <li><strong>Report breaches.</strong> Tell the Board and each affected person without delay, with a detailed report to the Board within 72 hours.</li>
          <li><strong>Honour data principal rights.</strong> Access, correction, completion, erasure, grievance redress and nomination, answered within the period you publish (no more than 90 days).</li>
          <li><strong>Protect children&apos;s data.</strong> Get verifiable consent from a parent before processing a child&apos;s data, and do not track, profile or target advertising at children.</li>
          <li><strong>Publish a contact.</strong> A Data Protection Officer or another person who answers questions about your processing.</li>
        </ol>
        <p>
          Significant Data Fiduciaries must also appoint a Data Protection Officer based in India, run a data protection impact assessment and an
          independent audit every year, check that their algorithms do not put people&apos;s rights at risk, and follow any limits the government
          sets on moving specified data out of India.
        </p>
      </section>

      <section>
        <h2>Penalties</h2>
        <ul>
          <li>Up to <strong>₹250 crore</strong> for failing to take reasonable security safeguards</li>
          <li>Up to <strong>₹200 crore</strong> for failing to report a breach</li>
          <li>Up to <strong>₹200 crore</strong> for breaching the duties on children&apos;s data</li>
          <li>Up to <strong>₹150 crore</strong> for breaching the extra duties of a Significant Data Fiduciary</li>
          <li>Up to <strong>₹50 crore</strong> for other breaches of the Act or Rules</li>
        </ul>
        <p>
          See our <Link href="/blog/dpdp-act-penalties">guide to DPDP penalties</Link>.
        </p>
      </section>

      <section>
        <h2>How Compli tracks DPDP</h2>
        <p>
          Compli breaks the Act and the Rules into individual requirements and decides each one from evidence, not from a checklist you tick.
        </p>
        <ul>
          <li><strong>It finds where personal data lives.</strong> Read-only connectors to your cloud, HR, identity, code and finance tools build a map of data stores, who can reach them and which vendors receive data.</li>
          <li><strong>It checks the safeguards itself.</strong> Encryption, access, logging and backups are tested against your real systems on every collection.</li>
          <li><strong>It asks the right person for the rest.</strong> Duties no system can show, such as your notice text or how you handle a rights request, go to a named owner as a short question, and the answer is kept as evidence with a renewal date.</li>
          <li><strong>It drafts fixes for approval.</strong> When a requirement fails, an agent proposes the fix; a named person approves it. Nothing changes without that approval.</li>
          <li><strong>It reuses work across frameworks.</strong> Controls are shared, so a safeguard you prove for ISO 27001 or SOC 2 also counts for DPDP where the two genuinely overlap.</li>
        </ul>
        <p>
          Compli also covers <Link href="/cert-in-compliance">CERT-In</Link>, RBI and SEBI cyber security rules, ISO 27001, SOC 2, PCI DSS, GDPR and HIPAA. Compare the two privacy laws in <Link href="/blog/dpdp-vs-gdpr">DPDP vs GDPR</Link>.
        </p>
      </section>
    </GuidePage>
  );
}
