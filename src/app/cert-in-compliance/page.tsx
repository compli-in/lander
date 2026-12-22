import type { Metadata } from "next";
import Link from "next/link";
import { GuidePage, type GuideFaq } from "@/components/GuidePage";

export const metadata: Metadata = {
  title: "CERT-In compliance: 6-hour reporting, 180-day logs and checklist",
  description:
    "What the CERT-In Directions of April 2022 require: reporting incidents within 6 hours, keeping logs for 180 days in India, clock sync and a point of contact. A checklist, and how Compli tracks it.",
  alternates: { canonical: "/cert-in-compliance" },
};

const faqs: GuideFaq[] = [
  {
    question: "Who do the CERT-In Directions apply to?",
    answer:
      "Service providers, intermediaries, data centres, body corporates and government organisations in India. In practice that covers almost every company running IT systems in India. Data centres, cloud and VPS providers, VPN providers and virtual asset service providers have extra record-keeping duties.",
  },
  {
    question: "How quickly must a cyber incident be reported to CERT-In?",
    answer:
      "Within 6 hours of noticing the incident or being told about it, for any incident type listed in the Directions. You can send the details you have and follow up with more later.",
  },
  {
    question: "How long must logs be kept under CERT-In rules?",
    answer:
      "Logs from all ICT systems must be kept for a rolling 180 days, within Indian jurisdiction, and handed to CERT-In when asked.",
  },
  {
    question: "What happens if a company does not follow the CERT-In Directions?",
    answer:
      "Not following the Directions can be punished under section 70B(7) of the Information Technology Act, 2000, with imprisonment of up to one year, a fine of up to ₹1 lakh, or both.",
  },
  {
    question: "How is CERT-In reporting different from DPDP breach reporting?",
    answer:
      "CERT-In wants listed cyber incidents within 6 hours. The DPDP Rules 2025 want personal data breaches reported to the Data Protection Board and affected people without delay, with a detailed report within 72 hours. One incident can trigger both, so plan for both clocks.",
  },
];

/**
 * Overview of the CERT-In Directions for buyers searching for CERT-In compliance help.
 *
 * @returns The page.
 */
export default function CertInCompliancePage() {
  return (
    <GuidePage
      path="/cert-in-compliance"
      title="CERT-In compliance"
      lede="CERT-In's Directions of 28 April 2022, issued under section 70B(6) of the IT Act, set rules for incident reporting, logging and clock sync that apply to almost every company running IT systems in India. Here is the checklist, and how Compli tracks it."
      updated="23 December 2026"
      faqs={faqs}
    >
      <section>
        <h2>The core duties</h2>
        <ol>
          <li><strong>Report incidents within 6 hours</strong> of noticing them or being told about them, for every incident type the Directions list.</li>
          <li><strong>Keep logs for 180 days.</strong> Enable logs on all ICT systems and keep them for a rolling 180 days within Indian jurisdiction.</li>
          <li><strong>Sync clocks.</strong> Connect system clocks to the NTP servers of the National Informatics Centre (NIC) or the National Physical Laboratory (NPL), or to servers traceable to them.</li>
          <li><strong>Name a point of contact</strong> to work with CERT-In, and share their details.</li>
          <li><strong>Answer CERT-In&apos;s requests</strong> for information or help within the time it sets.</li>
        </ol>
      </section>

      <section>
        <h2>Incidents you must report</h2>
        <p>The Directions list the incident types. They include:</p>
        <ul>
          <li>Targeted scanning or probing of critical networks and systems</li>
          <li>Compromise of critical systems or information, and unauthorised access to IT systems or data</li>
          <li>Website defacement, or malicious code and links planted on a website</li>
          <li>Malicious code such as viruses, worms, ransomware and cryptominers</li>
          <li>Attacks on servers such as databases, mail and DNS, and on network devices such as routers</li>
          <li>Identity theft, spoofing and phishing</li>
          <li>Denial of service and distributed denial of service attacks</li>
          <li>Data breaches and data leaks</li>
          <li>Attacks on cloud computing systems, IoT devices and critical infrastructure</li>
          <li>Fake mobile apps, and unauthorised access to social media accounts</li>
        </ul>
        <p>
          More on the reporting clock in our guide to <Link href="/blog/cert-in-6-hour-incident-reporting">CERT-In 6-hour incident reporting</Link>.
        </p>
      </section>

      <section>
        <h2>Extra duties for some providers</h2>
        <ul>
          <li><strong>Data centres, cloud and VPS providers, and VPN providers</strong> must keep accurate records of their subscribers, including names, contact details, addresses, IP addresses and the purpose of hiring the service, for 5 years.</li>
          <li><strong>Virtual asset service providers, exchanges and custodian wallet providers</strong> must keep KYC records and transaction records for 5 years.</li>
        </ul>
      </section>

      <section>
        <h2>Checklist</h2>
        <ul>
          <li>Every system that writes logs sends them to a central store in India</li>
          <li>That store keeps at least 180 days and cannot be edited by the people it records</li>
          <li>Every server, laptop and network device takes its time from NIC, NPL or a traceable source</li>
          <li>A named point of contact, with a deputy, and CERT-In has their details</li>
          <li>An incident runbook that classifies incidents against the CERT-In list and starts the 6-hour clock</li>
          <li>A record of each incident reported, with the time it was noticed and the time it was reported</li>
        </ul>
      </section>

      <section>
        <h2>How Compli tracks CERT-In</h2>
        <ul>
          <li><strong>Logging is checked on your real systems.</strong> Compli reads your cloud accounts and tools with read-only access and checks that logging is turned on and how long logs are kept.</li>
          <li><strong>The point of contact, clock sync and runbook are owned by a named person.</strong> They answer a short question and attach the document; Compli keeps it as evidence and asks again before it goes stale.</li>
          <li><strong>Gaps become fixes for approval.</strong> An agent drafts each fix, and a named person approves it before anything changes.</li>
        </ul>
        <p>
          The same evidence counts towards the <Link href="/dpdp-compliance">DPDP Act</Link>, RBI and SEBI cyber security rules, ISO 27001 and SOC 2 where they overlap.
        </p>
      </section>
    </GuidePage>
  );
}
