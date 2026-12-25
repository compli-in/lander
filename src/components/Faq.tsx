import Image from "next/image";
import Link from "next/link";
import { faqs } from "@/data/faq";
import { Heading, Reveal } from "./ui";

/** Brand CTA: flat mist-blue card, Oho pointing back at the one orange action. */
export function CallToAction({ title, body }: { title: string; body: string }) {
  return (
    <section className="bg-[#faf6ef] px-4 py-14 sm:px-6 sm:py-20">
      <Reveal className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start gap-8 rounded-lg bg-[#dce7ef] px-7 py-10 sm:px-12 sm:py-14 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="display text-[32px] text-[#111113] sm:text-[42px]">{title}</h2>
            <p className="mt-3 text-[18px] leading-[28px] text-[#343438]">{body}</p>
            <Link
              href="#early-access"
              className="mt-7 inline-flex min-h-[52px] items-center rounded-md bg-[#ff6900] px-6 text-[16px] font-bold leading-6 text-[#111113] transition hover:bg-[#ff7f24]"
            >
              Request early access
            </Link>
          </div>
          <Image
            src="/brand/oho/Oho-cue-left.webp"
            alt="Oho pointing towards the request button"
            width={512}
            height={512}
            className="h-[180px] w-[180px] shrink-0 self-center sm:h-[230px] sm:w-[230px]"
          />
        </div>
      </Reveal>
    </section>
  );
}

/** Calm two-column FAQ accordion on warm white surface. */
export function Faq() {
  return (
    <section id="faq" className="border-t border-[#e5dfd7] bg-white px-4 py-18 text-[#111113] sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[2fr_3fr]">
        <Heading index="07" label="Questions" title={<>Questions people ask <em>before signing up</em></>} />
        <Reveal>
          <div className="divide-y divide-[#ece7e0] border-y border-[#ece7e0]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[16px] font-medium tracking-tight text-[#111113] transition-colors hover:text-[#5c5c62] [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#e5dfd7] bg-[#faf6ef] text-[#5c5c62]" aria-hidden="true">
                    <span className="absolute h-px w-2.5 bg-current" />
                    <span className="absolute h-2.5 w-px bg-current transition-transform duration-200 group-open:rotate-90 group-open:opacity-0" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 text-[14.5px] leading-relaxed text-[#343438]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
