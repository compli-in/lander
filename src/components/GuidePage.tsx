import { ReactNode } from "react";
import Link from "next/link";
import { TopNav } from "./TopNav";
import Footer from "./Footer";
import JsonLd from "./JsonLd";

export interface GuideFaq {
  question: string;
  answer: string;
}

/**
 * Shell for the framework overview pages (DPDP, CERT-In). Each page is written
 * to answer the questions a buyer types into a search box or an AI assistant,
 * so it carries its own FAQ and breadcrumb structured data.
 *
 * @param props.path - The page's path, used for the canonical URL and breadcrumbs.
 * @param props.title - The visible heading.
 * @param props.lede - One or two sentences under the heading.
 * @param props.updated - When the facts on the page were last checked, shown to readers.
 * @param props.faqs - Questions and answers, rendered at the bottom and as FAQPage data.
 * @param props.children - The body.
 * @returns The page.
 */
export function GuidePage({
  path,
  title,
  lede,
  updated,
  faqs,
  children,
}: {
  path: string;
  title: string;
  lede: string;
  updated: string;
  faqs: GuideFaq[];
  children: ReactNode;
}) {
  const url = `https://compli.in${path}`;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://compli.in" },
      { "@type": "ListItem", position: 2, name: title, item: url },
    ],
  };

  return (
    <div className="min-h-screen bg-[color:var(--bg)] text-[color:var(--text)]">
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />
      <TopNav />
      <main className="px-6 pb-24 pt-36">
        <article className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-6 text-xl leading-relaxed text-[color:var(--text-dim)]">{lede}</p>
          <p className="mt-4 font-mono text-xs text-[color:var(--text-muted)]">Facts checked {updated}. This page is a guide, not legal advice.</p>
          <div className="mt-12 space-y-10 leading-relaxed text-[color:var(--text-dim)] [&_a]:text-[color:var(--text)] [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-[color:var(--text)] [&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:font-medium [&_h3]:text-[color:var(--text)] [&_li]:mt-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_p+p]:mt-3 [&_ul+p]:mt-4 [&_ol+p]:mt-4 [&_p+ul]:mt-3[&_strong]:text-[color:var(--text)] [&_ul]:list-disc [&_ul]:pl-5">
            {children}
          </div>
          <section className="mt-16 border-t border-[color:var(--border)] pt-12">
            <h2 className="text-2xl font-semibold tracking-tight">Common questions</h2>
            <dl className="mt-6 space-y-8">
              {faqs.map((f) => (
                <div key={f.question}>
                  <dt className="font-medium text-[color:var(--text)]">{f.question}</dt>
                  <dd className="mt-2 leading-relaxed text-[color:var(--text-dim)]">{f.answer}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section className="mt-16 rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-card)] p-8">
            <h2 className="text-xl font-semibold tracking-tight">See where you stand</h2>
            <p className="mt-2 text-[color:var(--text-dim)]">
              Connect your tools with read-only access and Compli shows which requirements are met, which are not, and the proof behind each answer.
            </p>
            <Link href="/#early-access" className="mt-4 inline-block font-medium text-[color:var(--text)] underline underline-offset-4">
              Request early access
            </Link>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}
