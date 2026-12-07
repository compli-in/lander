import Link from "next/link";
import { faqs } from "@/data/faq";
import { Heading, Reveal } from "./ui";

/** A band inviting the visitor to sign up, placed where interest is highest. */
export function CallToAction({ title, body }: { title: string; body: string }) {
  return (
    <section className="border-t border-[color:var(--hair)] bg-[color:var(--bg)] px-6 py-20 text-[color:var(--text)]">
      <Reveal className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="display text-3xl sm:text-4xl">{title}</p>
          <p className="mt-3 max-w-xl text-[color:var(--text-dim)]">{body}</p>
        </div>
        <Link href="#early-access" className="shrink-0 self-start rounded-full bg-[color:var(--text)] px-6 py-3 text-sm font-medium text-[color:var(--bg)] transition hover:bg-white md:self-auto">
          Request early access
        </Link>
      </Reveal>
    </section>
  );
}

/** The questions people ask before signing up, each one opening in place. */
export function Faq() {
  return (
    <section id="faq" className="border-t border-[color:var(--hair)] bg-[color:var(--bg)] px-6 py-28 text-[color:var(--text)]">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[2fr_3fr]">
        <Heading index="07" label="Questions" title={<>Asked <em>before signing up.</em></>} />
        <Reveal>
          <div className="border-t border-[color:var(--hair)]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group border-b border-[color:var(--hair)]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] text-[color:var(--text)] [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="relative h-3 w-3 shrink-0 text-[color:var(--text-muted)]" aria-hidden="true">
                    <span className="absolute left-0 top-1/2 h-px w-3 bg-current" />
                    <span className="absolute left-1/2 top-0 h-3 w-px bg-current transition-transform duration-300 group-open:rotate-90" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-[color:var(--text-dim)]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
