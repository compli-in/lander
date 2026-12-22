import { agents } from "./Agents";
import { Reveal, Seal } from "./ui";

const GLYPHS: Record<string, [string, string, string]> = {
  Scanner: ["100%", "70%", "40%"],
  Discovery: ["40%", "100%", "70%"],
  Remediation: ["70%", "40%", "100%"],
  Policy: ["100%", "100%", "55%"],
  Evidence: ["55%", "85%", "85%"],
};

const CONNECTORS: { name: string; file: string; wordmark?: boolean }[] = [
  { name: "AWS", file: "aws.svg", wordmark: true },
  { name: "GitHub", file: "github.svg" },
  { name: "Zoho People", file: "zoho.svg" },
  { name: "Darwinbox", file: "darwinbox.webp", wordmark: true },
  { name: "Keka", file: "keka.svg", wordmark: true },
  { name: "Okta", file: "okta.svg" },
  { name: "Jira", file: "jira.svg" },
  { name: "Slack", file: "slack.svg" },
];

const SECURITY = ["Tenant separation enforced in Postgres", "A separate key per credential record", "Every change chained to the previous entry"];

/** Four creatives in place of text grids: the agents, proof by date, sources to frameworks, and security. */
export function Bento() {
  return (
    <section id="agents" className="border-t border-[#d6cebf] bg-[#f5f2ea] px-4 py-18 text-[#15140f] sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-12">
        <Reveal className="rounded-2xl bg-[#15140f] p-6 text-[#f5f2ea] sm:p-9 lg:col-span-7">
          <h2 className="max-w-[460px] text-[28px] font-medium leading-[1.1] tracking-[-0.03em] sm:text-[34px]">Five agents. Always working. Never deciding for you.</h2>
          <ul className="mt-7 flex flex-col">
            {agents.map((agent) => (
              <li key={agent.name} className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[#38352d] py-4">
                <span className="flex h-11 w-11 shrink-0 flex-col justify-center gap-[5px]" aria-hidden="true">
                  {GLYPHS[agent.name].map((w, i) => (
                    <span key={i} className="h-[5px] rounded-full bg-[#8f8cf5]" style={{ width: w }} />
                  ))}
                </span>
                <span className="w-[140px] shrink-0 text-[20px] font-medium tracking-[-0.02em] sm:text-[22px]">{agent.name}</span>
                <span className="min-w-0 flex-[1_1_200px] text-[15px] text-[#bdb7a9]">{agent.does}</span>
                <span className={`rounded-full border px-2.5 py-1.5 font-mono text-[12px] ${agent.auto ? "border-[#7fd6a8] text-[#7fd6a8]" : "border-[#f0b45a] text-[#f0b45a]"}`}>
                  {agent.auto ? "runs by itself" : "waits for you"}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.05} className="ruled relative overflow-hidden rounded-2xl border border-[#d6cebf] bg-[#fffdf8] p-6 sm:p-9 lg:col-span-5">
          <h2 className="text-[28px] font-medium leading-[1.1] tracking-[-0.03em] sm:text-[34px]">Proof ready for any date.</h2>
          <p className="mt-3 max-w-[340px] text-[16px] leading-normal text-[#5c5850]">Pick a day. See what was true, who approved it, and the evidence behind it.</p>
          <p className="mt-11 font-mono text-[40px] font-medium leading-none tracking-[-0.04em] text-[#3a36db] sm:text-[58px]">14.03.2026</p>
          <div className="relative mt-6 h-11" aria-hidden="true">
            <div className="absolute inset-x-0 top-[21px] h-0.5 bg-[#15140f]" />
            <div className="absolute inset-x-0 top-3 h-5" style={{ backgroundImage: "repeating-linear-gradient(to right, #15140f 0 1px, transparent 1px 16px)" }} />
            <div className="absolute left-[62%] top-0 h-11 w-[3px] bg-[#3a36db]" />
            <div className="absolute left-[calc(62%-9px)] -top-1 h-[21px] w-[21px] rounded-full bg-[#3a36db]" />
          </div>
          <div className="mt-2 flex justify-between font-mono text-[12px] text-[#5c5850]"><span>APR 2025</span><span>TODAY</span></div>
          <div className="mt-7 flex flex-col gap-2 text-[15px]">
            <p className="flex justify-between gap-3 bg-[#fffdf8] py-0.5"><span>MFA enforced for 42 of 42 users</span><span className="font-mono text-[#17794f]">pass</span></p>
            <p className="flex justify-between gap-3 bg-[#fffdf8] py-0.5"><span>analytics-replica outside India</span><span className="font-mono text-[#a32812]">fail</span></p>
          </div>
        </Reveal>

        <Reveal className="rounded-2xl bg-[#e9e6fb] p-6 sm:p-9 lg:col-span-5">
          <h2 className="text-[28px] font-medium leading-[1.1] tracking-[-0.03em] sm:text-[34px]">Everything in. Every framework updated.</h2>
          <ul className="mt-7 grid grid-cols-4 gap-2.5">
            {CONNECTORS.map((c) => (
              <li key={c.name} className="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl bg-[#fffdf8] p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/brand/connectors/${c.file}`} alt="" className={c.wordmark ? "h-5 w-auto max-w-[80%] object-contain" : "h-6 w-6 object-contain"} style={{ filter: "brightness(0)" }} loading="lazy" />
                <span className="text-center text-[11px] leading-tight text-[#5c5850]">{c.name}</span>
              </li>
            ))}
          </ul>
          <div className="mx-auto h-7 w-px bg-[#15140f]" aria-hidden="true" />
          <ul className="flex flex-wrap justify-center gap-2">
            {["DPDP Act", "CERT-In", "ISO 27001", "SOC 2"].map((f) => (
              <li key={f} className="rounded-lg bg-[#15140f] px-4 py-2.5 text-[15px] font-medium text-[#f5f2ea]">{f}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.05} className="flex flex-wrap items-center gap-8 rounded-2xl border border-[#d6cebf] bg-[#fffdf8] p-6 sm:p-9 lg:col-span-7">
          <div className="min-w-0 flex-[1_1_300px]">
            <h2 className="text-[28px] font-medium leading-[1.1] tracking-[-0.03em] sm:text-[34px]">Careful by design, not by promise.</h2>
            <div className="mt-8 flex items-baseline gap-4">
              <p className="text-[96px] font-medium leading-[0.8] tracking-[-0.06em] sm:text-[120px]">0</p>
              <p className="max-w-[220px] text-[18px] leading-[1.35]">write permissions. Scans run in single-use, read-only containers.</p>
            </div>
            <ul className="mt-8 flex flex-col gap-2.5 text-[15px] text-[#5c5850]">
              {SECURITY.map((line) => (
                <li key={line} className="border-t border-[#e4ddcf] pt-2.5">{line}</li>
              ))}
            </ul>
          </div>
          <Seal id="mumbai-seal" tilt={9} label="Hosted in India, AWS Mumbai region" ring="HOSTED IN INDIA · AWS AP-SOUTH-1 · BY DEFAULT ·" name="Mumbai" line="19.07°N 72.87°E" className="h-[180px] w-[180px] shrink-0 sm:h-[200px] sm:w-[200px]" />
        </Reveal>
      </div>
    </section>
  );
}
