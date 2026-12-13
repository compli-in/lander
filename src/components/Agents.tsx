import { AgentMark, Heading, Reveal } from "./ui";

export const agents = [
  {
    name: "Scanner",
    does: "Runs read-only scans when an account connects or a schedule is due.",
    last: "02:10 · Scanned 412 assets in ap-south-1 and us-east-1. 3 facts changed.",
    auto: true,
  },
  {
    name: "Discovery",
    does: "Spots new data stores and proposes whether they hold personal data.",
    last: "02:11 · analytics-replica replicates customers-primary. Proposed: personal data.",
    auto: false,
  },
  {
    name: "Remediation",
    does: "Drafts the fix for each new issue, with the steps and the reason for each.",
    last: "02:12 · Drafted a 4-step fix for “Personal data outside India”.",
    auto: false,
  },
  {
    name: "Policy",
    does: "Reads published policies and finds the sentences that can be checked.",
    last: "Mon · Found 6 checkable sentences in Data Retention Policy v3.",
    auto: false,
  },
  {
    name: "Evidence",
    does: "Notices evidence about to expire and asks its owner for a fresh copy.",
    last: "Tue · Q3 access review expires in 9 days. Asked Arjun Mehta.",
    auto: false,
  },
];

/** The five agents: what each does, and what it did most recently. */
export function Agents() {
  return (
    <section id="agents" className="relative border-t border-[color:var(--hair)] bg-[color:var(--bg)] px-6 py-28 text-[color:var(--text)]">
      <div className="mx-auto max-w-6xl">
        <Heading index="03" label="The agents" title={<>Five agents. Always working. <em>Never deciding for you.</em></>}>
          Each one watches the graph for a particular kind of change and proposes the next step. Apart from starting a
          read-only scan, nothing an agent proposes happens until a named person approves it.
        </Heading>

        <Reveal>
          <ul className="border-t border-[color:var(--hair)]">
            {agents.map((agent) => (
              <li key={agent.name} className="group grid gap-x-8 gap-y-2 border-b border-[color:var(--hair)] py-6 transition-colors duration-300 hover:bg-white/[0.02] md:grid-cols-[200px_1fr_1.15fr] md:items-baseline md:px-4">
                <h3 className="flex items-center gap-2.5 text-xl">
                  <AgentMark className="text-[color:var(--text-muted)] transition-colors duration-300 group-hover:text-[color:var(--accent)]" />
                  <span className="display text-[26px]">{agent.name}</span>
                </h3>
                <p className="text-[15px] leading-relaxed text-[color:var(--text-dim)]">{agent.does}</p>
                <p className="font-mono text-[12.5px] leading-relaxed text-[color:var(--text-muted)]">
                  {agent.last}
                  <span className="ml-2 whitespace-nowrap" style={{ color: agent.auto ? "var(--text-dim)" : "var(--med)" }}>
                    {agent.auto ? "· ran by itself" : "· waited for approval"}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {[
            ["Typed actions, not free text", "An agent can only propose things the platform knows how to carry out and undo. It cannot improvise."],
            ["Masked before the model", "Account ids, resource names and people are replaced with placeholders before anything is sent to a model."],
            ["Your choice of model", "Use a hosted model or one you run yourself. The agents still work from rules alone when no model is connected."],
            ["Open to your own assistant", "Compli is an MCP server. Claude, Cursor or any assistant that speaks MCP can question the graph with the permissions of the person using it."],
          ].map(([title, body]) => (
            <div key={title}>
              <h3 className="text-[15px] font-medium text-[color:var(--text)]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[color:var(--text-dim)]">{body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
