import { comparisonRows } from "@/data/comparison";
import { Heading, Reveal } from "./ui";

const SECURITY = [
  ["DB-level isolation", "Tenant separation enforced in Postgres, not just app code."],
  ["Per-record encryption", "Credentials sealed with a separate key per record."],
  ["Tamper-evident log", "Every change chained to the previous entry."],
  ["Short-lived read-only", "Single-use scan containers. Zero write access."],
  ["Hosted in India", "AWS ap-south-1 (Mumbai) by default."],
  ["Honest scores", "Unknown never counts as passing."],
];

const STEPS = [
  ["Connect read-only", "Link AWS or import people & vendors."],
  ["Graph builds itself", "Facts, rules, and scores populate automatically."],
  ["Approve & verify", "Review proposals in Slack. Scores update live."],
];

/** Security guarantees, mobile-native India-first comparison, and 3-step onboarding. */
export function Trust() {
  return (
    <>
      <section className="relative border-b border-[#d6cebf] bg-white px-4 py-18 text-[#15140f] sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Heading index="04" label="Security" title={<>Careful by design, <em>not by promise.</em></>} />
          <div className="grid gap-px overflow-hidden rounded-2xl border border-[#d6cebf] bg-[#d6cebf] sm:grid-cols-2 lg:grid-cols-3">
            {SECURITY.map(([title, body], i) => (
              <Reveal key={title} delay={(i % 3) * 0.04} className="bg-[#fffdf8] p-5 transition-colors hover:bg-white sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#d6cebf] bg-white font-mono text-[10.5px] text-[#3a36db]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-[15.5px] font-medium tracking-tight text-[#15140f]">{title}</h3>
                </div>
                <p className="mt-2 pl-9 text-[13.5px] leading-snug text-[#5c5850]">{body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative border-b border-[#d6cebf] bg-[#f5f2ea] px-4 py-18 text-[#15140f] sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Heading index="05" label="India-first" title={<>Built here, <em>for here.</em></>} />
          <Reveal>
            {/* Mobile-native comparison cards (no horizontal scrolling) */}
            <div className="grid gap-2.5 sm:hidden">
              {comparisonRows.map((r) => (
                <div key={r.dimension} className="rounded-xl border border-[color:var(--border)] bg-white p-4">
                  <p className="text-[13.5px] font-semibold text-[color:var(--text)]">{r.dimension}</p>
                  <div className="mt-2.5 grid gap-1.5 text-[13px]">
                    <p className="flex items-center justify-between gap-2 rounded-lg bg-[#e9e6fb]/70 px-3 py-2 font-medium text-[color:var(--text)]">
                      <span>Compli</span>
                      <span className="text-right text-emerald-700">✓ {r.compli}</span>
                    </p>
                    <p className="flex items-center justify-between gap-2 px-3 py-1 text-[color:var(--text-muted)]">
                      <span>Vanta / Drata</span>
                      <span className="text-right">{r.vanta}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop table */}
            <div className="hidden overflow-hidden rounded-2xl border border-[color:var(--border)] bg-white sm:block">
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">Compli versus competitors comparison</caption>
                <thead>
                  <tr className="border-b border-[color:var(--border)] bg-zinc-50/80 font-mono text-[11px] uppercase tracking-[0.12em] text-[color:var(--text-muted)]">
                    <th scope="col" className="px-6 py-3 font-medium">Dimension</th>
                    <th scope="col" className="px-6 py-3 font-medium">Vanta or Drata</th>
                    <th scope="col" className="bg-[#e9e6fb]/60 px-6 py-3 font-semibold text-[color:var(--text)]">Compli</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[color:var(--hair)]">
                  {comparisonRows.map((r) => (
                    <tr key={r.dimension} className="transition-colors hover:bg-zinc-50/50">
                      <td className="px-6 py-3.5 text-[14px] font-medium text-[color:var(--text)]">{r.dimension}</td>
                      <td className="px-6 py-3.5 text-[14px] text-[color:var(--text-muted)]">{r.vanta}</td>
                      <td className="bg-[#e9e6fb]/40 px-6 py-3.5 text-[14px] font-medium text-[color:var(--text)]">
                        <span className="inline-flex items-center gap-2">
                          <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700" aria-hidden="true">
                            <svg viewBox="0 0 12 12" className="h-2.5 w-2.5"><path d="M2.5 6.2L5 8.7L9.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                          </span>
                          {r.compli}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="how-it-works" className="relative bg-white px-4 py-18 text-[#15140f] sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Heading index="06" label="How it works" title={<>A working graph <em>in an afternoon.</em></>} />
          <ol className="grid gap-px overflow-hidden rounded-2xl border border-[#d6cebf] bg-[#d6cebf] md:grid-cols-3">
            {STEPS.map(([title, body], i) => (
              <Reveal key={title} delay={i * 0.08} className="bg-[#fffdf8] p-6 transition-colors hover:bg-white sm:p-7">
                <li>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#3a36db]">
                      STEP {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-mono text-2xl font-normal text-[#d6cebf]">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-4 text-[17px] font-medium tracking-tight text-[#15140f]">{title}</h3>
                  <p className="mt-1.5 text-[14px] text-[#5c5850]">{body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
