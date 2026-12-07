import { comparisonRows } from "@/data/comparison";
import { Heading, Reveal } from "./ui";

const SECURITY = [
  ["Isolated in the database", "Each customer's data is separated by the database itself, not only by application code."],
  ["Encrypted per record", "Cloud credentials and tokens are sealed with a separate key for every record."],
  ["Tamper-evident log", "Every change is chained to the one before it, so an edited history is detectable."],
  ["Read-only, short-lived access", "Scans run in a single-use container with temporary read-only credentials. No agents to install."],
  ["Hosted in India", "Data stays in Mumbai (ap-south-1) by default, or inside your own environment."],
  ["Honest scores", "Unknown is shown as unknown. A missing or stale fact never counts as a pass."],
];

const STEPS = [
  ["Connect and import", "Add a read-only cloud role. Bring in people, vendors and systems by hand or from a spreadsheet."],
  ["The graph builds itself", "Facts land in the lake, the ontology gives them meaning and the rules run. You see where you stand on each framework."],
  ["Agents work, you approve", "Proposals arrive in the app or in Slack with their reasoning. Approve, and the graph updates when the fix lands."],
];

/** Why it is safe to rely on, why it is built for India, and how a company starts. */
export function Trust() {
  return (
    <>
      <section className="relative border-t border-[color:var(--hair)] bg-[color:var(--bg-deep)] px-6 py-28 text-[color:var(--text)]">
        <div className="mx-auto max-w-6xl">
          <Heading index="04" label="Built to be relied on" title={<>Careful by design, <em>not by promise.</em></>}>
            A compliance platform holds the keys to everything else. These are properties of how Compli is built, not settings
            someone has to remember.
          </Heading>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-[color:var(--hair)] bg-[color:var(--hair)] sm:grid-cols-2 lg:grid-cols-3">
            {SECURITY.map(([title, body], i) => (
              <Reveal key={title} delay={(i % 3) * 0.07} className="bg-[color:var(--bg-deep)] p-7">
                <p className="mb-4 font-mono text-[11px] text-[color:var(--text-muted)]">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="text-[16px] font-medium text-[color:var(--text)]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[color:var(--text-dim)]">{body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative border-t border-[color:var(--hair)] bg-[color:var(--bg)] px-6 py-28 text-[color:var(--text)]">
        <div className="mx-auto max-w-6xl">
          <Heading index="05" label="Why India needs its own platform" title={<>Built here, <em>for here.</em></>}>
            Vanta and Drata were built for US startups. The DPDP Act is not a checkbox you add on. It needs a platform that
            starts from Indian regulation and extends outward.
          </Heading>
          <Reveal>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left">
                <caption className="sr-only">Compli versus competitors comparison</caption>
                <thead>
                  <tr className="border-b border-[color:var(--hair-strong)] font-mono text-[11px] uppercase tracking-[0.12em] text-[color:var(--text-muted)]">
                    <th scope="col" className="py-3 font-normal">Dimension</th>
                    <th scope="col" className="py-3 font-normal">Vanta or Drata</th>
                    <th scope="col" className="py-3 font-normal text-[color:var(--text)]">Compli</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((r) => (
                    <tr key={r.dimension} className="border-b border-[color:var(--hair)]">
                      <td className="py-5 text-[color:var(--text-dim)]">{r.dimension}</td>
                      <td className="py-5 text-[color:var(--text-muted)]">{r.vanta}</td>
                      <td className="py-5 text-[color:var(--text)]">{r.compli}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="how-it-works" className="relative border-t border-[color:var(--hair)] bg-[color:var(--bg-deep)] px-6 py-28 text-[color:var(--text)]">
        <div className="mx-auto max-w-6xl">
          <Heading index="06" label="How it works" title={<>A working graph <em>in an afternoon.</em></>} />
          <ol className="grid gap-10 md:grid-cols-3">
            {STEPS.map(([title, body], i) => (
              <Reveal key={title} delay={i * 0.1}>
                <li className="border-t border-[color:var(--hair-strong)] pt-6">
                  <p className="display text-5xl text-[color:var(--text-muted)]">{i + 1}</p>
                  <h3 className="mt-5 text-[17px] font-medium text-[color:var(--text)]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[color:var(--text-dim)]">{body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
