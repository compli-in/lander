import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

// Not indexed until the text has been reviewed.
export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms for using the compli.in website.",
  robots: { index: false, follow: true },
};

/** Terms for the website. A draft: see the banner. */
export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="7 December 2026" draft>
      <section>
        <h2>What these terms cover</h2>
        <p>
          These terms apply to the website compli.in, including the blog. Use of the Compli product is governed by a separate
          agreement between Compli and each customer.
        </p>
      </section>
      <section>
        <h2>Information on this site</h2>
        <p>
          The website and blog describe compliance topics in general terms. Nothing here is legal advice, and reading it does not
          make you compliant with any law or standard. Product screens shown on the site are illustrations; names, companies and
          figures in them are examples.
        </p>
      </section>
      <section>
        <h2>Early access</h2>
        <p>
          Requesting early access does not guarantee access or create a contract. We will contact you at the email you provide. How
          we handle that information is described in the <a href="/privacy">Privacy Policy</a>.
        </p>
      </section>
      <section>
        <h2>Content and trade marks</h2>
        <p>
          The content of this site belongs to Compli unless stated otherwise. Names of regulations, standards and other companies
          are used only to describe them and belong to their owners.
        </p>
      </section>
      <section>
        <h2>No warranty</h2>
        <p>
          The website is provided as it is. We try to keep it accurate and available, but we do not promise that it is free of
          errors, complete, up to date, or always reachable.
        </p>
      </section>
      <section>
        <h2>Limit of our liability</h2>
        <p>
          To the extent the law allows, Compli is not liable for any indirect or consequential loss, or for loss of profit, business
          or data, arising from your use of this website or from relying on what it says. Nothing in these terms limits liability
          that cannot be limited under the law that applies.
        </p>
      </section>
      <section>
        <h2>Governing law</h2>
        <p>
          These terms are governed by the laws of India. Any dispute about them or about this website will be decided by the courts
          of India.
        </p>
      </section>
      <section>
        <h2>Changes</h2>
        <p>If we change these terms we will update the date at the top of this page.</p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>
          Questions about these terms: <a href="mailto:hello@compli.in">hello@compli.in</a>.
        </p>
      </section>
    </LegalPage>
  );
}
