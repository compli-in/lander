import Image from "next/image";
import { comparisonRows } from "@/data/comparison";
import { Heading, Reveal } from "./ui";

const SECURITY_MORE = ["Tenant isolation in the database", "A separate key per credential", "Unknown never counts as passing"];

/** Security guarantees, mobile-native India-first comparison, and the three kinds of work behind one finding. */
export function Trust() {
  return (
    <>
      <section className="relative border-b border-[#e5dfd7] bg-white px-4 py-18 text-[#111113] sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Heading index="04" label="Security" title={<>Careful by design, <em>not by promise.</em></>} />
          <div className="grid gap-3 lg:grid-cols-3">
            <Reveal className="flex min-h-[260px] flex-col justify-between rounded-lg bg-[#111113] p-7 text-[#faf6ef]">
              <p className="text-[150px] font-bold leading-[0.8] tracking-[-0.06em]" aria-hidden="true">0</p>
              <div>
                <h3 className="text-[24px] font-bold leading-tight tracking-[-0.015em]"><span className="sr-only">Zero </span>write access</h3>
                <p className="mt-1 text-[15px] text-[#dce7ef]">Read-only, single-use scans.</p>
              </div>
            </Reveal>

            <Reveal delay={0.05} className="flex min-h-[260px] flex-col justify-between rounded-lg bg-[#dce7ef] p-7">
              <svg viewBox="0 0 200 120" className="h-[120px] w-[200px]" aria-hidden="true">
                <circle cx="100" cy="74" r="44" fill="none" stroke="#111113" strokeOpacity="0.12" strokeWidth="2" />
                <circle cx="100" cy="74" r="28" fill="none" stroke="#111113" strokeOpacity="0.22" strokeWidth="2" />
                <path d="M100 86 C 84 64, 78 54, 78 44 a22 22 0 1 1 44 0 c0 10 -6 20 -22 42Z" fill="#111113" />
                <circle cx="100" cy="44" r="8" fill="#ff6900" />
              </svg>
              <div>
                <h3 className="text-[24px] font-bold leading-tight tracking-[-0.015em]">Hosted in Mumbai</h3>
                <p className="mt-1 font-mono text-[14px] text-[#343438]">AWS ap-south-1</p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="flex min-h-[260px] flex-col justify-between rounded-lg border border-[#e5dfd7] bg-[#faf6ef] p-7">
              <svg viewBox="0 0 260 120" className="h-[120px] w-full max-w-[260px]" aria-hidden="true">
                {[0, 1, 2, 3].map((i) => (
                  <g key={i}>
                    {i < 3 && <path d={`M${48 + i * 68} 60 h20`} stroke="#111113" strokeWidth="3" strokeLinecap="round" />}
                    <rect x={i * 68} y="36" width="48" height="48" rx="8" fill={i === 3 ? "#111113" : "#ffffff"} stroke="#111113" strokeWidth="2" />
                    {i === 3 ? (
                      <path d="M217 60 l8 8 l14 -16" fill="none" stroke="#faf6ef" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                    ) : (
                      <>
                        <rect x={i * 68 + 10} y="50" width="28" height="4" rx="2" fill="#111113" />
                        <rect x={i * 68 + 10} y="60" width="18" height="4" rx="2" fill="#8ea4b5" />
                        <rect x={i * 68 + 10} y="70" width="24" height="4" rx="2" fill="#8ea4b5" />
                      </>
                    )}
                  </g>
                ))}
              </svg>
              <div>
                <h3 className="text-[24px] font-bold leading-tight tracking-[-0.015em]">Tamper-evident log</h3>
                <p className="mt-1 text-[15px] text-[#343438]">Every change chained to the last.</p>
              </div>
            </Reveal>
          </div>

          <ul className="mt-3 grid gap-3 sm:grid-cols-3">
            {SECURITY_MORE.map((item) => (
              <li key={item} className="flex items-center gap-3 rounded-lg border border-[#e5dfd7] px-5 py-4 text-[15.5px] font-bold text-[#111113]">
                <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0" aria-hidden="true">
                  <circle cx="10" cy="10" r="10" fill="#111113" />
                  <path d="M5.5 10.3l3 3 6-6.6" fill="none" stroke="#faf6ef" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative border-b border-[#e5dfd7] bg-[#faf6ef] px-4 py-18 text-[#111113] sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Heading index="05" label="India-first" title={<>Built in India, <em>for Indian businesses.</em></>} />
          <Reveal>
            {/* Mobile-native comparison cards (no horizontal scrolling) */}
            <div className="grid gap-2.5 sm:hidden">
              {comparisonRows.map((r) => (
                <div key={r.dimension} className="rounded-xl border border-[color:var(--border)] bg-white p-4">
                  <p className="text-[13.5px] font-semibold text-[color:var(--text)]">{r.dimension}</p>
                  <div className="mt-2.5 grid gap-1.5 text-[13px]">
                    <p className="flex items-center justify-between gap-2 rounded-lg bg-[#dce7ef]/70 px-3 py-2 font-medium text-[color:var(--text)]">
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
                    <th scope="col" className="bg-[#dce7ef]/60 px-6 py-3 font-semibold text-[color:var(--text)]">Compli</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[color:var(--hair)]">
                  {comparisonRows.map((r) => (
                    <tr key={r.dimension} className="transition-colors hover:bg-zinc-50/50">
                      <td className="px-6 py-3.5 text-[14px] font-medium text-[color:var(--text)]">{r.dimension}</td>
                      <td className="px-6 py-3.5 text-[14px] text-[color:var(--text-muted)]">{r.vanta}</td>
                      <td className="bg-[#dce7ef]/40 px-6 py-3.5 text-[14px] font-medium text-[color:var(--text)]">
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

      <section id="how-it-works" className="relative bg-white px-4 py-18 text-[#111113] sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Heading index="06" label="How it works" title={<>One finding, <em>three kinds of work.</em></>} />
          <ol className="grid gap-3 md:grid-cols-3">
            <Reveal className="flex flex-col rounded-lg bg-[#faf6ef] p-6">
              <li className="flex flex-1 flex-col">
                <div className="relative h-[176px]" aria-hidden="true">
                  {[
                    ["Policy §3.2", "Approved", "rotate-[-5deg] left-0 top-6"],
                    ["HR record", "12 June", "rotate-[3deg] left-[18%] top-2"],
                    ["AWS scan", "02:10", "rotate-[-1deg] left-[34%] top-10"],
                  ].map(([src, when, pos]) => (
                    <div key={src} className={`absolute w-[150px] rounded-md border border-[#e5dfd7] bg-white p-4 shadow-[0_8px_20px_-12px_rgba(17,17,19,0.35)] ${pos}`}>
                      <p className="text-[12.5px] text-[#343438]">{src}</p>
                      <p className="mt-0.5 text-[22px] font-bold leading-tight tracking-[-0.02em]">{when}</p>
                      <span className="mt-3 block h-1.5 w-16 rounded-full bg-[#dce7ef]" />
                      <span className="mt-1.5 block h-1.5 w-10 rounded-full bg-[#dce7ef]" />
                    </div>
                  ))}
                </div>
                <h3 className="mt-5 text-[22px] font-bold tracking-[-0.015em]">Collect the proof</h3>
                <p className="mt-1 text-[15.5px] text-[#343438]">Agents gather it, source and date attached.</p>
              </li>
            </Reveal>

            <Reveal delay={0.06} className="flex flex-col rounded-lg bg-[#dce7ef] p-6">
              <li className="flex flex-1 flex-col">
                <div className="flex h-[176px] items-center gap-2" aria-hidden="true">
                  <Image src="/brand/oho/Oho-front.webp" alt="" width={512} height={512} className="-ml-3 h-[120px] w-[120px] shrink-0" />
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <span className="rounded-md bg-white px-3 py-2.5 text-[18px] font-bold leading-none tracking-[-0.015em]">India only</span>
                    <span className="pl-3 text-[22px] font-bold leading-none text-[#ff6900]">≠</span>
                    <span className="rounded-md bg-[#faf6ef] px-3 py-2.5 text-[18px] font-bold leading-none tracking-[-0.015em]">us-east-1</span>
                  </div>
                </div>
                <h3 className="mt-5 text-[22px] font-bold tracking-[-0.015em]">Make sense of it</h3>
                <p className="mt-1 text-[15.5px] text-[#343438]">A specialist helps you read the finding.</p>
              </li>
            </Reveal>

            <Reveal delay={0.12} className="flex flex-col rounded-lg bg-[#111113] p-6 text-[#faf6ef]">
              <li className="flex flex-1 flex-col">
                <div className="flex h-[176px] items-center" aria-hidden="true">
                  <div className="w-full rounded-md bg-[#faf6ef] p-5 text-[#111113]">
                    <div className="flex items-center gap-3">
                      <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0">
                        <circle cx="20" cy="20" r="20" fill="#111113" />
                        <path d="M11 20.5l6 6 12-13" fill="none" stroke="#faf6ef" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <div>
                        <p className="text-[20px] font-bold leading-tight tracking-[-0.015em]">ap-south-1</p>
                        <p className="text-[13px] text-[#343438]">Approved by Priya</p>
                      </div>
                    </div>
                    <span className="mt-4 block h-2 w-full rounded-full bg-[#111113]" />
                  </div>
                </div>
                <h3 className="mt-5 text-[22px] font-bold tracking-[-0.015em]">Close the gap</h3>
                <p className="mt-1 text-[15.5px] text-[#dce7ef]">Your team fixes it. The record shows who.</p>
              </li>
            </Reveal>
          </ol>
        </div>
      </section>
    </>
  );
}
