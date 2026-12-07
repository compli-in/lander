import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

// Not indexed until the text has been reviewed.
export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Compli handles personal data collected through compli.in.",
  robots: { index: false, follow: true },
};

/** Privacy notice for the website. A draft: see the banner. */
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="7 December 2026" draft>
      <section>
        <h2>Who we are</h2>
        <p>
          Compli (&ldquo;we&rdquo;) runs the website compli.in. This notice covers personal data we collect through the website. It does
          not cover data our customers put into the Compli product; that is governed by the agreement with each customer.
        </p>
      </section>
      <section>
        <h2>What we collect and why</h2>
        <ul>
          <li>
            <strong>Early access requests.</strong> When you submit the form we collect your work email, company name,
            the frameworks you are interested in and, if you choose to say, what you want covered. We use this only to reply to you about access to Compli.
          </li>
          <li>
            <strong>Email you send us.</strong> If you write to hello@compli.in we keep the correspondence so we can answer.
          </li>
        </ul>
        <p>
          <strong>Visit counts without cookies.</strong> We use Cloudflare Web Analytics to count page views. It sets no cookies,
          stores nothing on your device and does not identify you.
        </p>
        <p>
          <strong>Analytics, only if you agree.</strong> If you choose &ldquo;Allow analytics&rdquo;, Google Analytics sets cookies
          and records which pages you visit, roughly where you are and what device you use, so we can see what is read. If you
          choose &ldquo;No thanks&rdquo;, nothing is loaded. You can change your choice at any time with &ldquo;Cookie
          settings&rdquo; at the bottom of any page. The website does not use advertising trackers.
        </p>
      </section>
      <section>
        <h2>Who we share it with</h2>
        <p>
          Form submissions are delivered to our internal Slack workspace so the team can respond, and the website is served by our
          hosting provider. If you allow analytics, visit data is processed by Google. We do not sell personal data or share it for anyone else&apos;s marketing.
        </p>
      </section>
      <section>
        <h2>How long we keep it</h2>
        <p>
          We keep early access requests until you become a customer, ask us to delete them, or 24 months pass without contact,
          whichever comes first.
        </p>
      </section>
      <section>
        <h2>Your rights</h2>
        <p>
          Under the Digital Personal Data Protection Act, 2023 you can ask us for a summary of the personal data we hold about you,
          ask us to correct or erase it, withdraw your consent, and raise a grievance. Write to{" "}
          <a href="mailto:hello@compli.in">hello@compli.in</a> and we will respond within the period the law requires. If you are not
          satisfied with our response you may complain to the Data Protection Board of India.
        </p>
      </section>
      <section>
        <h2>Changes</h2>
        <p>If we change this notice we will update the date at the top of this page.</p>
      </section>
    </LegalPage>
  );
}
