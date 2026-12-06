import Link from "next/link";
import { TopNav } from "@/components/TopNav";
import Footer from "@/components/Footer";

/** Shown for any address that does not exist. */
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[color:var(--bg)] text-[color:var(--text)]">
      <TopNav />
      <main className="flex flex-1 items-center px-6 pt-32 pb-24">
        <div className="mx-auto w-full max-w-6xl">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--text-muted)]">404 · No data</p>
          <h1 className="display text-5xl sm:text-7xl">
            This page does not exist. <em className="text-[color:var(--text-dim)]">We checked.</em>
          </h1>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/" className="rounded-full bg-[color:var(--text)] px-5 py-2.5 text-sm font-medium text-[color:var(--bg)] transition hover:bg-white">
              Back to the home page
            </Link>
            <Link href="/blog" className="rounded-full border border-[color:var(--hair-strong)] px-5 py-2.5 text-sm text-[color:var(--text-dim)] transition hover:text-[color:var(--text)]">
              Read the blog
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
