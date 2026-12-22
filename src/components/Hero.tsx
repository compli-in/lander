"use client";

import Link from "next/link";
import { FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE, Seal } from "./ui";

const SCORES: [string, number][] = [["DPDP Act", 61], ["CERT-In", 74], ["ISO 27001", 52], ["SOC 2", 49]];
const STEPS = ["Copy the database", "Set it up in Mumbai", "Point the app to the new copy", "Delete the US copy"];

function StepLabel({ n, title }: { n: string; title: string }) {
  return (
    <p className="mb-3 flex items-center gap-2.5 text-[16px] font-medium tracking-[-0.01em]">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#3a36db] font-mono text-[13px] text-white">{n}</span>
      {title}
    </p>
  );
}

/** Hero: the headline, then one gap traced, the decision waiting for a named person, and the proof it leaves. */
export function Hero() {
  const reduced = useReducedMotion();
  const enter = (delay: number) => ({
    initial: reduced ? false : ({ opacity: 0, y: 12 } as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: EASE, delay },
  });

  /** Carries the email down to the full form so the visitor only types it once. */
  function start(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("hero-email") ?? "");
    const form = document.getElementById("early-access");
    const target = form?.querySelector<HTMLInputElement>('input[name="email"]');
    if (target) target.value = email;
    form?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
    form?.querySelector<HTMLInputElement>('input[name="company"]')?.focus({ preventScroll: true });
  }

  return (
    <section className="relative overflow-hidden bg-[#f5f2ea] pt-28 sm:pt-36">
      <div className="ruled pointer-events-none absolute inset-x-0 bottom-0 top-[560px]" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-0 left-[8%] top-[560px] w-px bg-[#e9b7a8]" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <motion.p {...enter(0)} className="mb-5 font-mono text-[12px] uppercase tracking-[0.08em] text-[#5c5850] sm:text-[13px]">
            Data protection and security compliance for Indian companies
          </motion.p>
          <motion.h1 {...enter(0)} className="text-balance mx-auto max-w-[1000px] text-[38px] font-medium leading-[1.04] tracking-[-0.04em] text-[#15140f] sm:text-[58px] lg:text-[72px]">
            Stay compliant with India’s data laws,{" "}
            <span className="relative inline-block text-[#3a36db]">
              without the paperwork.
              <svg aria-hidden="true" viewBox="0 0 400 18" preserveAspectRatio="none" className="absolute -bottom-[0.16em] left-[-2%] h-[0.2em] w-[104%]">
                <path d="M3 12 C 90 3, 210 3, 396 9" fill="none" stroke="#3a36db" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </motion.h1>
          <motion.p {...enter(0.08)} className="mx-auto mt-8 max-w-[640px] text-[17px] leading-normal text-[#5c5850] sm:text-[19px]">
            Compli checks your company against the DPDP Act, CERT-In, ISO 27001 and SOC 2 every day. When something needs fixing, it explains the problem in plain words and prepares the fix for you to approve.
          </motion.p>
          <motion.form {...enter(0.14)} onSubmit={start} className="mx-auto mt-8 flex max-w-[480px] flex-col gap-2 rounded-xl border border-[#15140f] bg-[#fffdf8] p-1.5 sm:flex-row">
            <input
              required
              type="email"
              name="hero-email"
              aria-label="Email address"
              placeholder="you@company.com"
              className="min-h-[48px] min-w-0 flex-1 rounded-lg bg-transparent px-4 text-[16px] text-[#15140f] placeholder:text-[#8a857b] focus:outline-none"
            />
            <button type="submit" className="min-h-[48px] shrink-0 rounded-lg bg-[#3a36db] px-6 text-[15px] font-medium text-white transition hover:bg-[#2f2bb8]">
              Request early access
            </button>
          </motion.form>
          <motion.p {...enter(0.18)} className="mt-4 text-[15px]">
            <Link href="#story" className="font-medium text-[#15140f] underline decoration-[#3a36db] decoration-2 underline-offset-4 hover:text-[#3a36db]">
              See an example
            </Link>
          </motion.p>
        </div>

        <motion.div {...enter(0.22)} className="mt-16 flex flex-col items-center gap-6 pb-24 lg:mt-[88px] lg:flex-row lg:items-start lg:justify-center lg:gap-0">
          {/* The trace */}
          <div className="w-full max-w-[420px] lg:max-w-[290px] lg:flex-1">
            <StepLabel n="1" title="We spot the problem" />
            <div className="rounded-[10px] border border-[#d6cebf] bg-[#fffdf8] px-4 py-3.5 shadow-[0_1px_0_#e4ddcf]">
              <p className="font-mono text-[12px] text-[#5c5850]">THE LAW SAYS</p>
              <p className="mt-0.5 text-[17px] font-medium">Keep customer data safe</p>
              <p className="text-[14px] text-[#5c5850]">DPDP Act §8(5)</p>
            </div>
            <div className="ml-7 h-[22px] w-px bg-[#15140f]" aria-hidden="true" />
            <div className="rounded-[10px] border border-[#d6cebf] bg-[#fffdf8] px-4 py-3.5 shadow-[0_1px_0_#e4ddcf]">
              <p className="font-mono text-[12px] text-[#5c5850]">YOUR POLICY SAYS</p>
              <p className="mt-0.5 text-[17px] font-medium">“Customer data stays in India.”</p>
            </div>
            <div className="ml-7 h-[22px] w-px bg-[#c4321a]" aria-hidden="true" />
            <div className="rounded-[10px] border border-[#c4321a] bg-[#fff3ee] px-4 py-3.5">
              <p className="font-mono text-[12px] text-[#a32812]">WHAT WE FOUND</p>
              <p className="mt-0.5 text-[17px] font-medium">One database is in the US</p>
              <p className="font-mono text-[13px] text-[#a32812]">analytics-replica · us-east-1</p>
            </div>
          </div>

          <div className="mt-[150px] hidden h-px w-10 shrink-0 bg-[#15140f] lg:block" aria-hidden="true" />

          {/* The decision */}
          <div className="w-full max-w-[500px] lg:flex-[1.6]">
          <StepLabel n="2" title="We prepare the fix for you to approve" />
          <div className="hard-shadow relative rounded-[14px] border border-[#15140f] bg-[#fffdf8] p-7">
            <div className="flex items-center justify-between gap-3 text-[13px] text-[#5c5850]">
              <span>Waiting for your decision</span>
              <span className="font-mono">1 of 3</span>
            </div>
            <p className="mt-4 text-[26px] font-medium leading-[1.12] tracking-[-0.025em] sm:text-[30px]">Move the database to Mumbai</p>
            <p className="mt-3 text-[16px] leading-normal text-[#5c5850]">Our AI drafted these four steps, and nothing changes until someone on your team approves.</p>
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
          </div>

          <div className="mt-[150px] hidden h-px w-10 shrink-0 bg-[#15140f] lg:block" aria-hidden="true" />

          {/* The proof */}
          <div className="mt-8 w-full max-w-[420px] lg:mt-0 lg:max-w-[290px] lg:flex-1">
          <StepLabel n="3" title="Your auditor gets the proof" />
          <div className="relative pt-3">
            <div className="absolute inset-[0_6px_12px_10px] rotate-[4deg] rounded-[10px] border border-[#d6cebf] bg-[#fffdf8]" aria-hidden="true" />
            <div className="absolute inset-[6px_2px_6px_4px] -rotate-[2.5deg] rounded-[10px] border border-[#d6cebf] bg-[#fffdf8]" aria-hidden="true" />
            <div className="relative rounded-[10px] border border-[#d6cebf] bg-[#fffdf8] p-5">
              <p className="text-[13px] text-[#5c5850]">How ready you are, example</p>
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
              <p className="mt-[18px] border-t border-[#e4ddcf] pt-3.5 text-[13px] leading-snug text-[#5c5850]">Every score links to its evidence.</p>
            </div>
          </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
