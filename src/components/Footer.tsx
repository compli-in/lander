import Link from "next/link";
import { CookieSettingsButton } from "./Analytics";
import { Logo } from "./ui";
import { socialLinks } from "@/data/social";

export default function Footer() {
  return (
    <footer className="border-t border-[#e5dfd7] bg-[#faf6ef] px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <Link href="/" aria-label="compli.in home" className="inline-flex items-center">
              <Logo className="h-[33px] w-[140px]" />
            </Link>
            <p className="mt-2 text-[13px] text-[#5c5c62]">
              Security compliance. Built in India. Hosted in ap-south-1 (Mumbai)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] text-[#343438]">
            <Link href="/#platform" className="transition-colors hover:text-[#111113]">Platform</Link>
            <Link href="/#agents" className="transition-colors hover:text-[#111113]">Agents</Link>
            <Link href="/dpdp-compliance" className="transition-colors hover:text-[#111113]">DPDP</Link>
            <Link href="/cert-in-compliance" className="transition-colors hover:text-[#111113]">CERT-In</Link>
            <Link href="/blog" className="transition-colors hover:text-[#111113]">Blog</Link>
            <Link href="/privacy" className="transition-colors hover:text-[#111113]">Privacy</Link>
            <Link href="/terms" className="transition-colors hover:text-[#111113]">Terms</Link>
            <CookieSettingsButton enabled={Boolean(process.env.NEXT_PUBLIC_GA_ID)} />
            <a href="mailto:hello@compli.in" className="transition-colors hover:text-[#111113]">Contact</a>
            {socialLinks.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#111113]">
                {s.name}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-[#e5dfd7] pt-6 text-[12.5px] text-[#5c5c62] sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Compli. All rights reserved.</p>
          <p className="font-mono text-[11px]">DPDP Act · CERT-In · ISO 27001 · SOC 2</p>
        </div>
      </div>
    </footer>
  );
}
