import Link from "next/link";
import { CookieSettingsButton } from "./Analytics";
import { Logo } from "./ui";

export default function Footer() {
  return (
    <footer className="border-t border-[#d6cebf] bg-[#f5f2ea] px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 text-[15px] font-medium tracking-tight text-[#15140f]">
              <Logo className="h-[30px] w-[126px]" />
            </Link>
            <p className="mt-2 text-[13px] text-[#5c5850]">
              India&apos;s agentic compliance platform · Hosted in ap-south-1 (Mumbai)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] text-[#5c5850]">
            <Link href="/#platform" className="transition-colors hover:text-[#15140f]">Platform</Link>
            <Link href="/#agents" className="transition-colors hover:text-[#15140f]">Agents</Link>
            <Link href="/blog" className="transition-colors hover:text-[#15140f]">Blog</Link>
            <Link href="/privacy" className="transition-colors hover:text-[#15140f]">Privacy</Link>
            <Link href="/terms" className="transition-colors hover:text-[#15140f]">Terms</Link>
            <CookieSettingsButton enabled={Boolean(process.env.NEXT_PUBLIC_GA_ID)} />
            <a href="mailto:hello@compli.in" className="transition-colors hover:text-[#15140f]">Contact</a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-[#d6cebf] pt-6 text-[12.5px] text-[#5c5850] sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Compli. All rights reserved.</p>
          <p className="font-mono text-[11px]">DPDP Act · CERT-In · ISO 27001 · SOC 2</p>
        </div>
      </div>
    </footer>
  );
}
