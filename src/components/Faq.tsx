import Link from "next/link";
import { faqs } from "@/data/faq";
import { Heading, Reveal } from "./ui";

const START = [
  ["01", "Connect", "Link your tools in read-only mode, with nothing to install."],
  ["02", "Review", "See what needs fixing, explained in plain words."],
  ["03", "Approve", "Nothing changes until you say so."],
];

/** Closing panel: one ask, then the three steps it starts. */
export function CallToAction({ title }: { title: string }) {
  return (
    <section id="how-it-works" className="bg-[#f5f2ea] px-4 pb-18 sm:px-6 sm:pb-24">
      <Reveal className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-12 rounded-2xl bg-[#15140f] p-6 text-[#f5f2ea] sm:p-9">
          <div>
            <h2 className="max-w-[620px] text-[36px] font-medium leading-[1.03] tracking-[-0.04em] sm:text-[52px]">{title}</h2>
            <Link href="#early-access" className="mt-7 inline-flex min-h-[48px] items-center rounded-lg bg-[#3a36db] px-6 text-[15px] font-medium text-white transition hover:bg-[#4b47e6]">
              Request early access
            </Link>
          </div>
          <ol className="grid gap-x-4 gap-y-6 sm:grid-cols-3">
            {START.map(([n, name, line]) => (
              <li key={n} className="border-t border-[#38352d] pt-4">
                <p className="font-mono text-[12px] text-[#8f8cf5]">{n}</p>
                <p className="mt-1.5 text-[22px] font-medium tracking-[-0.02em]">{name}</p>
                <p className="mt-1 text-[15px] text-[#bdb7a9]">{line}</p>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  );
}

/** Calm two-column FAQ accordion on warm white surface. */
export function Faq() {
  return (
    <section id="faq" className="border-t border-[#d6cebf] bg-white px-4 py-18 text-[#15140f] sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[2fr_3fr]">
        <Heading index="07" label="Questions" title={<>Asked <em>before signing up.</em></>} />
        <Reveal>
          <div className="divide-y divide-[#e4ddcf] border-y border-[#e4ddcf]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[16px] font-medium tracking-tight text-[#15140f] transition-colors hover:text-[#3a36db] [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#d6cebf] bg-[#f5f2ea] text-[#5c5850]" aria-hidden="true">
                    <span className="absolute h-px w-2.5 bg-current" />
                    <span className="absolute h-2.5 w-px bg-current transition-transform duration-200 group-open:rotate-90 group-open:opacity-0" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 text-[14.5px] leading-relaxed text-[#5c5850]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
