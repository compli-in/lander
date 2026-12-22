"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { EASE, Seal } from "./ui";

const SCORES: [string, number][] = [["DPDP Act", 61], ["CERT-In", 74], ["ISO 27001", 52], ["SOC 2", 49]];
const STEPS = ["Snapshot the replica", "Restore in ap-south-1", "Repoint the analytics reader", "Retire the us-east-1 copy"];

/** Hero: the headline, then one gap traced, the decision waiting for a named person, and the proof it leaves. */
export function Hero() {
  const reduced = useReducedMotion();
  const enter = (delay: number) => ({
    initial: reduced ? false : ({ opacity: 0, y: 12 } as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: EASE, delay },
  });

  return (
    <section className="relative overflow-hidden bg-[#f5f2ea] pt-28 sm:pt-36">
      <div className="ruled pointer-events-none absolute inset-x-0 bottom-0 top-[560px]" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-0 left-[8%] top-[560px] w-px bg-[#e9b7a8]" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <motion.h1 {...enter(0)} className="text-balance text-[40px] font-medium leading-[1.02] tracking-[-0.04em] text-[#15140f] sm:text-[64px] lg:text-[82px]">
            Compliance that runs itself.
            <br />
            <span className="relative inline-block text-[#3a36db]">
              You approve.
              <svg aria-hidden="true" viewBox="0 0 400 18" preserveAspectRatio="none" className="absolute -bottom-[0.16em] left-[-2%] h-[0.2em] w-[104%]">
                <path d="M3 12 C 90 3, 210 3, 396 9" fill="none" stroke="#3a36db" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </motion.h1>
          <motion.p {...enter(0.08)} className="mx-auto mt-8 max-w-[600px] text-[17px] leading-normal text-[#5c5850] sm:text-[19px]">
            Compli connects your cloud, code, HR and policies into one living graph. Five AI agents find gaps, draft fixes, and keep proof ready for any date.
          </motion.p>
          <motion.div {...enter(0.14)} className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="#early-access" className="inline-flex min-h-[48px] items-center rounded-lg bg-[#3a36db] px-6 text-[15px] font-medium text-white transition hover:bg-[#2f2bb8]">
              Request early access
            </Link>
            <Link href="#story" className="inline-flex min-h-[48px] items-center rounded-lg border border-[#15140f] px-6 text-[15px] font-medium text-[#15140f] transition hover:bg-[#fffdf8]">
              See one night
            </Link>
          </motion.div>
        </div>

        <motion.div {...enter(0.22)} className="mt-16 flex flex-col items-center gap-6 pb-24 lg:mt-[88px] lg:flex-row lg:items-center lg:justify-center lg:gap-0">
          {/* The trace */}
          <div className="w-full max-w-[420px] lg:max-w-[290px] lg:flex-1">
            <p className="mb-3 text-[13px] text-[#5c5850]">Found at 02:10, traced in a minute</p>
            <div className="rounded-[10px] border border-[#d6cebf] bg-[#fffdf8] px-4 py-3.5 shadow-[0_1px_0_#e4ddcf]">
              <p className="font-mono text-[12px] text-[#5c5850]">LAW</p>
              <p className="mt-0.5 text-[17px] font-medium">DPDP Act §8(5)</p>
              <p className="text-[14px] text-[#5c5850]">Reasonable safeguards</p>
            </div>
            <div className="ml-7 h-[22px] w-px bg-[#15140f]" aria-hidden="true" />
            <div className="rounded-[10px] border border-[#d6cebf] bg-[#fffdf8] px-4 py-3.5 shadow-[0_1px_0_#e4ddcf]">
              <p className="font-mono text-[12px] text-[#5c5850]">YOUR POLICY §3.2</p>
              <p className="mt-0.5 text-[17px] font-medium">“Personal data is stored only within India.”</p>
            </div>
            <div className="ml-7 h-[22px] w-px bg-[#c4321a]" aria-hidden="true" />
            <div className="rounded-[10px] border border-[#c4321a] bg-[#fff3ee] px-4 py-3.5">
              <p className="font-mono text-[12px] text-[#a32812]">REALITY · AWS SCAN</p>
              <p className="mt-1 font-mono text-[16px] font-medium">analytics-replica</p>
              <p className="font-mono text-[14px] text-[#a32812]">region = us-east-1</p>
            </div>
          </div>

          <div className="hidden h-px w-14 shrink-0 bg-[#15140f] lg:block" aria-hidden="true" />

          {/* The decision */}
          <div className="hard-shadow relative w-full max-w-[500px] rounded-[14px] border border-[#15140f] bg-[#fffdf8] p-7 lg:flex-[1.6]">
            <div className="flex items-center justify-between gap-3 text-[13px] text-[#5c5850]">
              <span>Your decision</span>
              <span className="font-mono">1 of 3</span>
            </div>
            <p className="mt-4 text-[26px] font-medium leading-[1.12] tracking-[-0.025em] sm:text-[30px]">Move analytics-replica to Mumbai</p>
            <p className="mt-3 text-[16px] leading-normal text-[#5c5850]">Drafted by the Remediation agent. Four steps, with the reasoning for each. Nothing changes until a named person signs.</p>
            <ol className="mt-5 flex flex-col gap-2 border-t border-[#e4ddcf] pt-4 text-[15px]">
              {STEPS.map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span className="font-mono text-[#5c5850]">{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex gap-2.5" aria-hidden="true">
              <span className="inline-flex min-h-[44px] items-center rounded-lg bg-[#15140f] px-[22px] text-[15px] font-medium text-[#fffdf8]">Approve</span>
              <span className="inline-flex min-h-[44px] items-center rounded-lg border border-[#d6cebf] bg-[#fffdf8] px-[22px] text-[15px] font-medium">Reject</span>
            </div>
            <Seal id="hero-seal" label="Approved by Priya N., 02:14 IST" ring="APPROVED BY A NAMED PERSON · NEVER BY AN AGENT ·" name="Priya N." line="02:14 IST" className="absolute -bottom-10 -right-3 h-[130px] w-[130px] sm:-bottom-12 sm:-right-12 sm:h-[150px] sm:w-[150px]" />
          </div>

          <div className="hidden h-px w-14 shrink-0 bg-[#15140f] lg:block" aria-hidden="true" />

          {/* The proof */}
          <div className="relative mt-8 w-full max-w-[420px] pt-3 lg:mt-0 lg:max-w-[290px] lg:flex-1">
            <div className="absolute inset-[0_6px_12px_10px] rotate-[4deg] rounded-[10px] border border-[#d6cebf] bg-[#fffdf8]" aria-hidden="true" />
            <div className="absolute inset-[6px_2px_6px_4px] -rotate-[2.5deg] rounded-[10px] border border-[#d6cebf] bg-[#fffdf8]" aria-hidden="true" />
            <div className="relative rounded-[10px] border border-[#d6cebf] bg-[#fffdf8] p-5">
              <p className="text-[13px] text-[#5c5850]">Proof pack, example scenario</p>
              <p className="mt-1 text-[20px] font-medium tracking-[-0.015em]">As of 14 March 2026</p>
              <div className="mt-5 flex flex-col gap-3.5">
                {SCORES.map(([name, pct]) => (
                  <div key={name}>
                    <div className="flex justify-between text-[14px]">
                      <span>{name}</span>
                      <span className="font-mono">{pct}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 rounded-full bg-[#e9e3d6]">
                      <div className="h-1.5 rounded-full bg-[#3a36db]" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-[18px] border-t border-[#e4ddcf] pt-3.5 text-[13px] leading-snug text-[#5c5850]">Unknown never counts as passing.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
