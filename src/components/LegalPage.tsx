import { ReactNode } from "react";
import { TopNav } from "./TopNav";
import Footer from "./Footer";

/**
 * Shell for the privacy and terms pages. While `draft` is set the page says so
 * at the top, so nobody mistakes unreviewed text for the company's position.
 */
export function LegalPage({ title, updated, draft, children }: { title: string; updated: string; draft?: boolean; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[color:var(--bg)] text-[color:var(--text)]">
      <TopNav />
      <main className="px-6 pb-24 pt-36">
        <div className="mx-auto max-w-3xl">
          {draft && (
            <p className="mb-8 rounded-lg border border-[color:var(--med)]/50 bg-[color:var(--med)]/10 px-4 py-3 text-sm text-[color:var(--med)]" role="note">
              Draft. This text has not been reviewed by a lawyer and is not yet in force.
            </p>
          )}
          <h1 className="display text-5xl sm:text-6xl">{title}</h1>
          <p className="mt-4 font-mono text-xs text-[color:var(--text-muted)]">Last updated {updated}</p>
          <div className="mt-12 space-y-10 leading-relaxed text-[color:var(--text-dim)] [&_a]:text-[color:var(--text)] [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-medium [&_h2]:text-[color:var(--text)] [&_li]:mt-2 [&_p+p]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
            {children}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
