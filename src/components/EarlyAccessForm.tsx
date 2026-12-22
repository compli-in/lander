"use client";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { track } from "./Analytics";

type Payload = { email: string; company: string; coverage: string[]; frameworks: string[] };

const COVERAGE = ["Cloud infrastructure", "People and devices", "Vendors", "Policies and evidence", "Customer questionnaires"];

const CHIP_CLASS =
  "inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-[#e5dfd7] bg-[#faf8f5] px-3.5 py-2 text-[13.5px] font-medium text-[#343438] transition hover:border-[#b8afa2] hover:text-[#111113] has-[:checked]:border-[#111113] has-[:checked]:bg-[#111113] has-[:checked]:text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#8ea4b5]/40";

const INPUT_CLASS =
  "min-h-[44px] rounded-lg border border-[#e5dfd7] bg-[#fcfbfa] px-4 py-2.5 text-[15px] text-[#111113] placeholder:text-[#a8a29e] transition focus:border-[#111113] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#8ea4b5]/20";

export function EarlyAccessForm({ onSubmit }: { onSubmit?: (p: Payload) => Promise<void> }) {
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handle(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const frameworks = data.getAll("frameworks").map(String);
    const payload: Payload = {
      email: String(data.get("email") ?? ""),
      company: String(data.get("company") ?? ""),
      coverage: data.getAll("coverage").map(String),
      frameworks,
    };
    setSubmitting(true);
    try {
      if (onSubmit) {
        await onSubmit(payload);
      } else {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("Submission failed");
      }
      track("generate_lead");
      setDone(true);
    } finally {
      setSubmitting(false);
    }
  }

  const wrapperClass =
    "relative mx-auto max-w-2xl rounded-2xl border border-[#e5dfd7] bg-white p-5 shadow-[0_0_0_6px_rgba(229,223,215,0.4),0_20px_50px_-28px_rgba(18,17,15,0.14)] sm:p-10";

  if (done) {
    return (
      <div id="early-access" className={`${wrapperClass} text-center`}>
        <p className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-700" aria-hidden="true">
          ✓
        </p>
        <p className="mt-4 text-lg font-medium text-[#111113]">You&apos;re on the list. We&apos;ll reach out within 2 business days.</p>
      </div>
    );
  }

  return (
    <form id="early-access" onSubmit={handle} className={`${wrapperClass} grid gap-5`}>
      <div>
        <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#343438]">Early access</p>
        <h2 className="display mt-2 text-3xl text-[#111113] sm:text-4xl">Request early access.</h2>
        <p className="mt-2 text-[14.5px] text-[#343438]">We&apos;ll reach out within 2 business days with onboarding steps.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-[13.5px] font-medium text-[#111113]">
          Work email
          <input required type="email" name="email" placeholder="you@company.com" className={INPUT_CLASS} />
        </label>
        <label className="grid gap-1.5 text-[13.5px] font-medium text-[#111113]">
          Company
          <input required name="company" placeholder="Acme Technologies Pvt Ltd" className={INPUT_CLASS} />
        </label>
      </div>

      <fieldset className="grid gap-2.5">
        <legend className="text-[13.5px] font-medium text-[#111113]">Which framework first?</legend>
        <div className="flex flex-wrap gap-2">
          {["DPDP", "CERT-In", "ISO 27001", "SOC 2"].map((f) => (
            <label key={f} className={CHIP_CLASS}>
              <input type="checkbox" name="frameworks" value={f} className="sr-only" />
              {f}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="grid gap-2.5">
        <legend className="text-[13.5px] font-medium text-[#111113]">
          What do you want covered? <span className="font-normal text-[#5c5c62]">(optional)</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {COVERAGE.map((c) => (
            <label key={c} className={CHIP_CLASS}>
              <input type="checkbox" name="coverage" value={c} className="sr-only" />
              {c}
            </label>
          ))}
        </div>
      </fieldset>

      <button
        type="submit"
        disabled={submitting}
        className="mt-2 min-h-[46px] rounded-lg bg-[#ff6900] px-5 py-3 text-[14.5px] font-medium text-[#111113] shadow-sm transition hover:bg-[#ff7f24] disabled:opacity-60"
      >
        {submitting ? "Submitting…" : "Request early access"}
      </button>

      <p className="text-xs leading-relaxed text-[#5c5c62]">
        We use these details only to reply about access to Compli. See the{" "}
        <Link href="/privacy" className="underline underline-offset-4 hover:text-[#111113]">privacy policy</Link>.
      </p>
    </form>
  );
}
