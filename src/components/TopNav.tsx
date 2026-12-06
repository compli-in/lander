"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/#story", label: "Story" },
  { href: "/#platform", label: "Platform" },
  { href: "/#agents", label: "Agents" },
  { href: "/#how-it-works", label: "How it Works" },
  { href: "/blog", label: "Blog" },
];

/** Fixed top bar. Links sit in the bar on wide screens and behind a menu button on narrow ones. */
export function TopNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    h();
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  // Escape closes the menu, as it would a dialog.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled || open ? "border-b border-[color:var(--border)] bg-[color:var(--bg)]/90 backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 text-sm">
        <Link href="/" className="flex items-center gap-2.5 text-[15px] font-semibold tracking-tight text-[color:var(--text)]">
          <svg width="22" height="22" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="6" y="10" width="28" height="5" rx="2.5" fill="#26262b" />
            <rect x="6" y="10" width="22" height="5" rx="2.5" fill="#0EA5E9" />
            <rect x="6" y="18" width="28" height="5" rx="2.5" fill="#26262b" />
            <rect x="6" y="18" width="26" height="5" rx="2.5" fill="#0EA5E9" opacity="0.7" />
            <rect x="6" y="26" width="28" height="5" rx="2.5" fill="#26262b" />
            <rect x="6" y="26" width="18" height="5" rx="2.5" fill="#0EA5E9" opacity="0.45" />
          </svg>
          compli.in
        </Link>
        <div className="flex items-center gap-3 text-[color:var(--text-dim)] md:gap-7">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hidden transition-colors hover:text-[color:var(--text)] md:inline">
              {link.label}
            </Link>
          ))}
          <Link href="/#early-access" className="whitespace-nowrap rounded-full bg-[color:var(--text)] px-3.5 py-1.5 font-medium text-[color:var(--bg)]">
            Request Early Access
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--hair-strong)] text-[color:var(--text)] md:hidden"
          >
            <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
              {open ? (
                <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              ) : (
                <path d="M2.5 5h11M2.5 11h11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <ul id="mobile-menu" className="border-t border-[color:var(--hair)] px-6 py-2 md:hidden">
          {LINKS.map((link) => (
            <li key={link.href} className="border-b border-[color:var(--hair)] last:border-0">
              <Link href={link.href} onClick={() => setOpen(false)} className="block py-3.5 text-base text-[color:var(--text)]">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
