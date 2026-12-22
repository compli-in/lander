"use client";

import { useReducedMotion } from "motion/react";
import { LogoMark, Reveal } from "./ui";

const INPUTS = [
  { label: "Cloud accounts", sub: "AWS · Azure", dot: "bg-[#8ea4b5]" },
  { label: "Code & repos", sub: "GitHub · GitLab", dot: "bg-[#111113]" },
  { label: "People & HR", sub: "Zoho · Darwinbox · Keka", dot: "bg-emerald-500" },
  { label: "Policies", sub: "Versioned rules", dot: "bg-violet-500" },
  { label: "Evidence", sub: "Expiring proof", dot: "bg-amber-500" },
];

const OUTPUTS = [
  { label: "DPDP Act", sub: "Main rules May 2027", badge: "India" },
  { label: "CERT-In", sub: "6h reporting · 180d logs", badge: "India" },
  { label: "ISO 27001", sub: "Shared control layer", badge: "Global" },
  { label: "SOC 2", sub: "Shared control layer", badge: "Global" },
];

/** file: logo in /public/brand/connectors (rendered in one ink). wordmark: the logo already spells the name. */
const CONNECTORS: { name: string; file?: string; wordmark?: boolean; wide?: boolean }[] = [
  { name: "AWS", file: "aws.svg", wordmark: true },
  { name: "Azure", file: "microsoftazure.svg" },
  { name: "GitHub", file: "github.svg" },
  { name: "GitLab", file: "gitlab.svg" },
  { name: "Slack", file: "slack.svg" },
  { name: "Microsoft Teams", file: "microsoftteams.svg" },
  { name: "Zoho People", file: "zoho.svg" },
  { name: "Darwinbox", file: "darwinbox.webp", wordmark: true },
  { name: "Keka", file: "keka.svg", wordmark: true },
  { name: "greytHR", file: "greythr.svg", wordmark: true },
  { name: "SpringVerify", file: "springverify.svg", wordmark: true },
  { name: "RazorpayX", file: "razorpay.svg" },
  { name: "Jira", file: "jira.svg" },
  { name: "Linear", file: "linear.svg" },
  { name: "Freshservice", file: "freshworks.svg", wordmark: true },
  { name: "Okta", file: "okta.svg" },
  { name: "Google Workspace", file: "google.svg" },
  { name: "Jamf", file: "jamf.svg", wordmark: true },
  { name: "Hexnode", file: "hexnode.svg", wordmark: true },
  { name: "CrowdStrike", file: "crowdstrike.svg", wordmark: true },
  { name: "Snyk", file: "snyk.svg" },
];

/**
 * Calm converging flow diagram (Inputs → Compli → Frameworks) + real connector marquee.
 * Explains the entire architecture in under 4 seconds with minimal text.
 */
export function RoutingDiagram() {
  const reduced = useReducedMotion();
  const inYs = [56, 128, 200, 272, 344];
  const outYs = [86, 162, 238, 314];

  return (
    <section className="border-y border-[#e5dfd7] bg-white px-4 py-16 sm:px-6 sm:py-22">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#5c5c62]">
            Where the proof comes from
          </p>
          <h2 className="display mt-3 text-[30px] text-[#111113] sm:text-[42px]">
            Collect the proof once <em>and use it for every framework</em>
          </h2>
        </Reveal>

        {/* Desktop converging SVG routing diagram */}
        <Reveal className="relative mt-12 hidden h-[400px] lg:block">
          <svg
            viewBox="0 0 1100 400"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {/* Left input curves → central hub */}
            {inYs.map((y, i) => {
              const d = `M 250 ${y} C 385 ${y}, 395 200, 488 200`;
              return (
                <g key={`in-${i}`}>
                  <path d={d} fill="none" stroke="#e5dfd7" strokeWidth="1.5" />
                  {!reduced && (
                    <path
                      d={d}
                      fill="none"
                      stroke="#111113"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      className="route-pulse"
                      style={{ animationDelay: `${i * 0.25}s` }}
                    />
                  )}
                </g>
              );
            })}
            {/* Central hub → right framework curves */}
            {outYs.map((y, i) => {
              const d = `M 612 200 C 705 200, 715 ${y}, 850 ${y}`;
              return (
                <g key={`out-${i}`}>
                  <path d={d} fill="none" stroke="#e5dfd7" strokeWidth="1.5" />
                  {!reduced && (
                    <path
                      d={d}
                      fill="none"
                      stroke="#111113"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      className="route-pulse"
                      style={{ animationDelay: `${0.35 + i * 0.28}s` }}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* Left: 5 input source cards */}
          {INPUTS.map((item, i) => (
            <div
              key={item.label}
              className="absolute left-0 w-[230px] -translate-y-1/2 rounded-xl border border-[#e5dfd7] bg-[#fcfbfa] px-3.5 py-2.5 shadow-[0_1px_2px_rgba(18,17,15,0.03)]"
              style={{ top: `${(inYs[i] / 400) * 100}%` }}
            >
              <div className="flex items-center gap-2.5">
                <span className={`h-2 w-2 shrink-0 rounded-full ${item.dot}`} aria-hidden="true" />
                <p className="text-[13.5px] font-medium text-[#111113]">{item.label}</p>
              </div>
              <p className="mt-0.5 pl-4.5 font-mono text-[10.5px] text-[#5c5c62]">{item.sub}</p>
            </div>
          ))}

          {/* Center: Compli hub node */}
          <div className="absolute left-1/2 top-1/2 flex h-[124px] w-[124px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-2xl border border-[#ded7cd] bg-white shadow-[0_0_0_8px_rgba(249,245,240,0.9),0_12px_32px_-16px_rgba(18,17,15,0.18)]">
            <LogoMark className="h-9 w-9" tone="light" />
            <span className="mt-2 text-[12px] font-semibold tracking-tight text-[#111113]">Compli</span>
            <span className="font-mono text-[9.5px] text-[#5c5c62]">Graph + Rules</span>
          </div>

          {/* Right: 4 framework output cards */}
          {OUTPUTS.map((item, i) => (
            <div
              key={item.label}
              className="absolute right-0 w-[230px] -translate-y-1/2 rounded-xl border border-[#e5dfd7] bg-white px-4 py-3 shadow-[0_2px_8px_-4px_rgba(18,17,15,0.08)]"
              style={{ top: `${(outYs[i] / 400) * 100}%` }}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[14px] font-medium text-[#111113]">{item.label}</p>
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[9.5px] ${
                    item.badge === "India"
                      ? "bg-[#dce7ef] text-[#111113]"
                      : "bg-[#f4f0ea] text-[#343438]"
                  }`}
                >
                  {item.badge}
                </span>
              </div>
              <p className="mt-0.5 font-mono text-[10.5px] text-[#5c5c62]">{item.sub}</p>
            </div>
          ))}
        </Reveal>

        {/* Mobile / tablet clean stacked flow */}
        <div className="mt-10 grid gap-4 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {INPUTS.map((item, i) => (
              <div
                key={item.label}
                className={`rounded-xl border border-[#e5dfd7] bg-[#fcfbfa] px-3 py-2.5 ${i === INPUTS.length - 1 ? "col-span-2" : ""}`}
              >
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${item.dot}`} aria-hidden="true" />
                  <p className="text-[13px] font-medium text-[#111113]">{item.label}</p>
                </div>
                <p className="mt-0.5 pl-4 font-mono text-[10px] text-[#5c5c62]">{item.sub}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center gap-1" aria-hidden="true">
            <span className="h-5 w-px bg-[#c5d3de]" />
            <div className="flex items-center gap-2 rounded-xl border border-[#ded7cd] bg-white px-4 py-2.5 shadow-[0_0_0_4px_rgba(249,245,240,0.9)]">
              <LogoMark className="h-6 w-6" tone="light" />
              <span className="text-[13px] font-semibold text-[#111113]">Compli Graph + Rules</span>
            </div>
            <span className="h-5 w-px bg-[#c5d3de]" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            {OUTPUTS.map((item) => (
              <div key={item.label} className="rounded-xl border border-[#e5dfd7] bg-white px-3 py-2.5">
                <p className="text-[13px] font-medium text-[#111113]">{item.label}</p>
                <p className="mt-0.5 font-mono text-[10px] text-[#5c5c62]">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Real connector marquee */}
        <div className="mt-14 border-t border-[#ece7e0] pt-10">
          <p className="mb-5 text-center font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#5c5c62]">
            Connectors built for Indian &amp; global stacks
          </p>
          <div
            className="relative overflow-hidden"
            style={{
              maskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
              WebkitMaskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
            }}
          >
            <div className="marquee-track flex gap-2.5">
              {[...CONNECTORS, ...CONNECTORS].map((c, i) => (
                <span
                  key={`${c.name}-${i}`}
                  aria-hidden={i >= CONNECTORS.length}
                  className="flex h-14 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg border border-[#e5dfd7] bg-[#faf6ef] px-5 text-[15px] font-bold text-[#111113]"
                >
                  {c.file && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={`/brand/connectors/${c.file}`}
                      alt={c.wordmark ? c.name : ""}
                      className={c.wordmark ? "h-6 w-auto max-w-[130px] object-contain" : c.wide ? "h-5 w-auto max-w-[96px] object-contain" : "h-6 w-6 object-contain"}
                      style={{ filter: "brightness(0)" }}
                      loading="lazy"
                    />
                  )}
                  {!c.wordmark && c.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
