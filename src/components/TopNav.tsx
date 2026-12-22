"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./ui";

const LINKS = [
  { href: "/#story", label: "Story" },
  { href: "/#platform", label: "Platform" },
  { href: "/#agents", label: "Agents" },
  { href: "/#how-it-works", label: "How it Works" },
  { href: "/blog", label: "Blog" },
];

/** Clean warm-paper sticky top bar, zero clutter. */
export function TopNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 16);
    h();
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled || open
          ? "border-[#e5dfd7] bg-[#faf6ef]/92 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 text-sm sm:h-[72px] sm:px-6">
        <Link href="/" aria-label="compli.in home" className="flex shrink-0 items-center py-1">
          <Logo className="h-[33px] w-[140px] sm:h-[40px] sm:w-[168px]" />
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[15px] font-normal text-[#343438] transition-colors hover:text-[#111113]"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/#early-access"
            className="whitespace-nowrap rounded-md bg-[#111113] px-3 py-2 text-[13px] font-bold text-[#faf6ef] transition hover:bg-[#343438] sm:px-4 sm:py-2.5 sm:text-[14px]"
          >
            <span className="sm:hidden">Early access</span>
            <span className="hidden sm:inline">Request early access</span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#e5dfd7] bg-white text-[#111113] md:hidden"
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
        <ul id="mobile-menu" className="border-t border-[#e5dfd7] bg-[#faf6ef] px-4 py-2 shadow-lg md:hidden">
          {LINKS.map((link) => (
            <li key={link.href} className="border-b border-[#e5dfd7] last:border-0">
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center text-[15px] font-medium text-[#111113]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
