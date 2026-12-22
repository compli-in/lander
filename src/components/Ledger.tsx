import { Reveal, Seal } from "./ui";

const ROWS: { time: string; who: string; what: string; mark: string; tone: string; signed?: boolean }[] = [
  { time: "02:10", who: "Compli", what: "A new database shows up in the US.", mark: "found", tone: "text-[#5c5850]" },
  { time: "02:11", who: "Compli", what: "It holds customer data, which breaks your policy.", mark: "flagged", tone: "text-[#a32812]" },
  { time: "02:11", who: "Compli", what: "Linked to the exact law and policy line.", mark: "traced", tone: "text-[#5c5850]" },
  { time: "02:12", who: "Compli", what: "A four-step fix is drafted and waits for approval.", mark: "drafted", tone: "text-[#5c5850]" },
  { time: "02:14", who: "Priya N.", what: "Reads it and approves, from Slack.", mark: "signed", tone: "text-[#3a36db]", signed: true },
  { time: "09:30", who: "Compli", what: "The database is now in Mumbai and the proof is saved.", mark: "pass", tone: "text-[#17794f]" },
];

/** The story: one night written as a ledger, with the approval stamped on it. */
export function Ledger() {
  return (
    <section id="story" className="border-t border-[#d6cebf] bg-[#f5f2ea] px-4 py-18 sm:px-6 sm:py-24">
      <Reveal className="mx-auto max-w-6xl">
        <div className="hard-shadow relative rounded-2xl border border-[#15140f] bg-[#fffdf8] p-6 pb-10 sm:p-9 sm:pb-10">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-[32px] font-medium leading-[1.05] tracking-[-0.035em] sm:text-[44px]">Here’s what happens when something goes wrong</h2>
            <p className="font-mono text-[12px] text-[#5c5850]">EXAMPLE SCENARIO · ACME FINTECH</p>
          </div>
          <ol className="relative mt-7 border-t border-[#e4ddcf] pl-5 sm:pl-7 lg:pr-[200px]">
            <span className="absolute bottom-0 left-2 top-0 w-px bg-[#e9b7a8] sm:left-3" aria-hidden="true" />
            {ROWS.map((row) => (
              <li
                key={row.what}
                className={`flex flex-wrap items-baseline gap-x-5 gap-y-0.5 border-b border-[#e4ddcf] py-2 pr-3 sm:min-h-[40px] ${row.signed ? "bg-[#e9e6fb]" : ""}`}
              >
                <span className="w-14 shrink-0 font-mono text-[15px] font-medium">{row.time}</span>
                <span className="w-[110px] shrink-0 text-[15px] text-[#5c5850]">{row.who}</span>
                <span className="min-w-0 flex-[1_1_260px] text-[17px] font-medium tracking-[-0.01em]">{row.what}</span>
                <span className={`font-mono text-[12px] ${row.tone}`}>{row.mark}</span>
              </li>
            ))}
          </ol>
          <Seal id="ledger-seal" tilt={-12} label="Approved by Priya N., 02:14 IST" ring="APPROVED BY A NAMED PERSON · NEVER BY AN AGENT ·" name="Priya N." line="02:14 IST" className="absolute bottom-9 right-10 hidden h-[156px] w-[156px] lg:block" />
        </div>
      </Reveal>
    </section>
  );
}
