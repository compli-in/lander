"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { EASE } from "./ui";

const FRAMEWORKS = ["DPDP Act", "CERT-In", "ISO 27001", "SOC 2"];

/** Brand-book hero: bold DM Sans headline on ivory, and Oho noticing one finding on a mist-blue card. */
export function Hero() {
  const reduced = useReducedMotion();
  const enter = (delay: number, y = 12) => ({
    initial: reduced ? false : ({ opacity: 0, y } as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: EASE, delay },
  });

  return (
    <section className="relative overflow-hidden bg-[#faf6ef] pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-12">
        <div>
          <motion.p {...enter(0)} className="text-[15px] font-bold text-[#111113] sm:text-[16px]">
            Security compliance. Built in India.
          </motion.p>

          <motion.h1
            {...enter(0.05)}
            className="display mt-5 text-[42px] leading-[1.05] text-[#111113] sm:text-[54px] lg:text-[58px] lg:leading-[62px]"
          >
            Finding the gap is<br className="hidden lg:block" /> only half the job<span className="text-[#ff6900]">.</span>
          </motion.h1>

          <motion.p {...enter(0.1)} className="mt-6 max-w-[520px] text-[18px] leading-[28px] text-[#343438]">
            Our AI collects audit evidence from your tools. Our specialists help you fix gaps and write the policies your business needs.
          </motion.p>

          <motion.div {...enter(0.15)} className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <Link
              href="#early-access"
              className="inline-flex min-h-[52px] items-center justify-center rounded-md bg-[#ff6900] px-6 text-[16px] font-bold leading-6 text-[#111113] transition hover:bg-[#ff7f24]"
            >
              Request early access
            </Link>
            <Link
              href="#story"
              className="inline-flex min-h-[52px] items-center justify-center rounded-md border border-[#111113] px-6 text-[16px] font-bold leading-6 text-[#111113] transition hover:bg-[#111113] hover:text-[#faf6ef]"
            >
              See one finding
            </Link>
          </motion.div>

          <motion.ul
            {...enter(0.2)}
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#e5dfd7] pt-5 text-[14px] font-bold text-[#343438]"
          >
            {FRAMEWORKS.map((f) => (
              <li key={f}>{f}</li>
            ))}
            <li className="font-normal">Hosted in Mumbai</li>
          </motion.ul>
        </div>

        <motion.figure {...enter(0.18, 20)} className="m-0 rounded-lg bg-[#dce7ef] p-5 sm:p-8">
          <figcaption className="text-[13px] font-bold text-[#111113]">Illustrative example</figcaption>

          <div className="mt-2 flex items-end gap-3 sm:gap-5">
            <Image
              src="/brand/oho/Oho-glance-right.webp"
              alt="Oho, the Compli character, glancing at the records beside him"
              width={512}
              height={512}
              priority
              className="-mb-3 -ml-3 h-[120px] w-[120px] shrink-0 sm:h-[168px] sm:w-[168px]"
            />
            <p className="pb-4 text-[21px] font-bold leading-[1.15] tracking-[-0.015em] text-[#111113] sm:pb-7 sm:text-[26px]">
              Your policy says India only, but one database is in the US.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-md bg-white p-5">
              <p className="text-[14px] text-[#343438]">Policy §3.2, approved</p>
              <p className="mt-1 text-[28px] font-bold leading-[1.1] tracking-[-0.02em] text-[#111113] sm:text-[30px]">India only</p>
              <p className="mt-2 text-[13.5px] leading-snug text-[#343438]">“Personal data is stored only within India.”</p>
            </div>
            <div className="rounded-md bg-[#faf6ef] p-5">
              <p className="text-[14px] text-[#343438]">AWS scan, 02:10</p>
              <p className="mt-1 flex items-baseline gap-2 text-[28px] font-bold leading-[1.1] tracking-[-0.02em] text-[#111113] sm:text-[30px]">
                <span className="whitespace-nowrap">us-east-1</span>
                <span className="inline-block h-3 w-3 shrink-0 rounded-full bg-[#ff6900]" aria-hidden="true" />
              </p>
              <p className="mt-2 font-mono text-[13px] text-[#343438]">analytics-replica</p>
            </div>
          </div>

          <div className="mt-3 flex flex-col gap-4 rounded-md bg-[#111113] p-5 text-[#faf6ef] sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[17px] font-bold leading-snug">Move analytics-replica to Mumbai</p>
              <p className="mt-1 text-[14px] leading-snug text-[#dce7ef]">
                An agent drafted a four-step fix, and nothing changes until Priya approves it.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center justify-center rounded-md bg-[#faf6ef] px-5 py-2.5 text-[15px] font-bold text-[#111113]" aria-hidden="true">
              Approve
            </span>
          </div>
        </motion.figure>
      </div>
    </section>
  );
}
