"use client";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { track } from "./Analytics";

type Payload = { email: string; company: string; coverage: string[]; frameworks: string[] };

/** What Compli keeps track of. Cloud is one part of it, so it is one choice among several, and none is required. */
const COVERAGE = ["Cloud infrastructure", "People and devices", "Vendors", "Policies and evidence", "Customer questionnaires"];

const CHIP_CLASS =
  "inline-flex items-center gap-2 bg-[color:var(--bg)] border border-[color:var(--border)] rounded-lg px-3 py-2 cursor-pointer hover:border-[color:var(--accent)]/60 transition";

const INPUT_CLASS =
  "bg-[color:var(--bg)] border border-[color:var(--border)] rounded-lg px-4 py-3 text-base text-[color:var(--text)] placeholder:text-[color:var(--text-muted)] focus:outline-none focus:border-[color:var(--accent)] focus:ring-2 focus:ring-[color:var(--accent)]/30 transition";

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
      // Counted without the email or company: only that a request happened.
      track("generate_lead");
      setDone(true);
    } finally {
      setSubmitting(false);
    }
  }

  const wrapperClass =
    "relative max-w-2xl mx-auto rounded-2xl border border-[color:var(--hair)] bg-[color:var(--surface)] p-10";

  if (done) {
    return (
      <div id="early-access" className={`${wrapperClass} text-center`}>
        <p className="text-[color:var(--text)] text-lg">You&apos;re on the list. We&apos;ll reach out within 2 business days.</p>
      </div>
    );
  }

  return (
    <form id="early-access" onSubmit={handle} className={`${wrapperClass} grid gap-5`}>
      <div>
        <h2 className="display text-4xl sm:text-5xl text-[color:var(--text)]">Request early access.</h2>
        <p className="text-sm text-[color:var(--text-dim)] mt-2">We&apos;ll reach out within 2 business days with onboarding steps.</p>
      </div>
      <label className="grid gap-1.5 text-sm font-medium text-[color:var(--text-dim)]">
        Work email
        <input
          required
          type="email"
          name="email"
          placeholder="you@company.com"
          className={INPUT_CLASS}
        />
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-[color:var(--text-dim)]">
        Company
        <input
          required
          name="company"
          placeholder="Acme Technologies Pvt Ltd"
          className={INPUT_CLASS}
        />
      </label>
      <fieldset className="grid gap-2.5">
        <legend className="text-sm font-medium text-[color:var(--text-dim)]">Which framework first?</legend>
        <div className="flex flex-wrap gap-3 text-sm text-[color:var(--text)]">
          {["DPDP", "CERT-In", "ISO 27001", "SOC 2"].map(f => (
            <label
              key={f}
              className={CHIP_CLASS}
            >
              <input type="checkbox" name="frameworks" value={f} className="accent-[color:var(--accent-cta)]" /> {f}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="grid gap-2.5">
        <legend className="text-sm font-medium text-[color:var(--text-dim)]">
          What do you want covered? <span className="font-normal text-[color:var(--text-muted)]">(optional)</span>
        </legend>
        <div className="flex flex-wrap gap-3 text-sm text-[color:var(--text)]">
          {COVERAGE.map(c => (
            <label key={c} className={CHIP_CLASS}>
              <input type="checkbox" name="coverage" value={c} className="accent-[color:var(--accent-cta)]" /> {c}
            </label>
          ))}
        </div>
      </fieldset>
      <button
        type="submit"
        disabled={submitting}
        className="mt-2 bg-[color:var(--text)] text-[color:var(--bg)] px-5 py-3.5 rounded-lg font-medium text-base hover:bg-white disabled:opacity-60 transition"
      >
        {submitting ? "Submitting…" : "Request Early Access →"}
      </button>
      <p className="text-xs leading-relaxed text-[color:var(--text-muted)]">
        We use these details only to reply about access to Compli. See the{" "}
        <Link href="/privacy" className="underline underline-offset-4 hover:text-[color:var(--text)]">privacy policy</Link>.
      </p>
    </form>
  );
}
