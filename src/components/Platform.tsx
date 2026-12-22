import { ReactNode } from "react";
import { GraphExplorer } from "./GraphExplorer";
import { Heading, Reveal } from "./ui";

function LakeFigure() {
  const rows = [["AWS · ap-south-1", "02:10"], ["GitHub · org repos", "02:10"], ["Policy v3 · §3.2", "signed"], ["Zoho People · HR", "synced"]];
  return (
    <div className="flex flex-col gap-1.5">
      {rows.map(([name, meta], i) => (
        <div key={name} className="flex justify-between gap-2.5 rounded-lg border border-[#d6cebf] bg-[#fffdf8] px-3 py-2 shadow-[0_1px_0_#e4ddcf]" style={{ marginLeft: i * 8 }}>
          <span className="truncate text-[14px] font-medium">{name}</span>
          <span className="font-mono text-[12px] text-[#5c5850]">{meta}</span>
        </div>
      ))}
    </div>
  );
}

function OntologyFigure() {
  return (
    <div>
      <div className="grid grid-cols-2 gap-1.5">
        {["DPDP Act", "CERT-In", "ISO 27001", "SOC 2"].map((f) => (
          <span key={f} className="rounded-lg border border-[#15140f] px-2 py-[7px] text-center font-mono text-[12px] font-medium">{f}</span>
        ))}
      </div>
      <div className="mx-auto h-5 w-px bg-[#15140f]" aria-hidden="true" />
      <div className="rounded-lg bg-[#15140f] px-3 py-2.5 text-center text-[#f5f2ea]">
        <p className="font-mono text-[11px] text-[#8f8cf5]">ONE SHARED CONTROL</p>
        <p className="mt-0.5 text-[14px] font-medium">Fix once, all four move</p>
      </div>
    </div>
  );
}

function GraphFigure() {
  const hops: [string, string, boolean?][] = [["LAW", "DPDP §8(5)"], ["RULE", "Policy §3.2"], ["ASSET", "analytics-replica", true], ["OWNER", "Priya N."]];
  return (
    <div className="flex flex-col">
      {hops.map(([kind, title, fail], i) => (
        <div key={kind}>
          {i > 0 && <div className={`ml-5 h-2.5 w-px ${fail ? "bg-[#c4321a]" : "bg-[#15140f]"}`} aria-hidden="true" />}
          <div className={`flex items-baseline justify-between gap-2.5 rounded-lg border px-3 py-[7px] ${fail ? "border-[#c4321a] bg-[#fff3ee]" : "border-[#d6cebf] bg-[#fffdf8]"}`}>
            <span className="text-[14px] font-medium">{title}</span>
            <span className={`font-mono text-[11px] ${fail ? "text-[#a32812]" : "text-[#5c5850]"}`}>{kind}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function AgentsFigure() {
  const glyphs = [["100%", "70%", "40%"], ["40%", "100%", "70%"], ["70%", "40%", "100%"], ["100%", "100%", "55%"], ["55%", "85%", "85%"]];
  return (
    <div>
      <div className="flex gap-3" aria-hidden="true">
        {glyphs.map((bars, i) => (
          <div key={i} className="flex flex-1 flex-col gap-[5px]">
            {bars.map((w, j) => (
              <div key={j} className="h-[5px] rounded-full bg-[#3a36db]" style={{ width: w }} />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-2.5 flex justify-between font-mono text-[11px] text-[#5c5850]">
        {["scan", "find", "fix", "policy", "proof"].map((l) => <span key={l}>{l}</span>)}
      </div>
      <p className="mt-[18px] inline-block -rotate-3 rounded-full border-[1.5px] border-[#3a36db] px-3.5 py-2 text-[14px] font-medium text-[#3a36db]">Approved by Priya N.</p>
    </div>
  );
}

const LAYERS: { fig: string; name: string; body: string; stat: string; figure: ReactNode; tint?: boolean }[] = [
  { fig: "02.1", name: "Context lake", body: "Every fact keeps its source and its timestamp.", stat: "REPLAY ANY DATE", figure: <LakeFigure /> },
  { fig: "02.2", name: "Ontology", body: "One typed model for DPDP, CERT-In, ISO 27001 and SOC 2.", stat: "SHARED CONTROLS", figure: <OntologyFigure />, tint: true },
  { fig: "02.3", name: "Knowledge graph", body: "Law to rule to asset to owner, in one trail.", stat: "THREE-CLICK TRACE", figure: <GraphFigure /> },
  { fig: "02.4", name: "Agents", body: "Five agents watch and propose. A person signs.", stat: "HUMAN APPROVAL", figure: <AgentsFigure /> },
];

const MCP_ROWS = [["asset", "analytics-replica · us-east-1"], ["rule", "Policy §3.2 · personal data stays in India"], ["source", "AWS scan · 02:10 · read-only"], ["affects", "DPDP Act · ISO 27001 · SOC 2"]];
const MCP_TAGS = ["read-only", "identifiers masked", "bring your own model", "typed actions only"];

/** The platform: what it knows (lake, ontology, graph), who acts on it (agents), and how you ask it (trail, MCP). */
export function Platform() {
  return (
    <section id="platform" className="border-t border-[#d6cebf] bg-[#f5f2ea] px-4 py-18 text-[#15140f] sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <Heading index="02" label="The platform" title={<>Agents are only as good as <em>what they know.</em></>} />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {LAYERS.map((layer, i) => (
            <Reveal key={layer.name} delay={i * 0.04} className={`flex flex-col rounded-2xl border p-7 ${layer.tint ? "border-[#e9e6fb] bg-[#e9e6fb]" : "border-[#d6cebf] bg-[#fffdf8]"}`}>
              <p className="font-mono text-[12px] text-[#5c5850]">{layer.fig}</p>
              <div className="mt-3 flex h-44 flex-col justify-center">{layer.figure}</div>
              <h3 className="mt-4 text-[26px] font-medium leading-[1.1] tracking-[-0.025em]">{layer.name}</h3>
              <p className="mt-2 flex-1 text-[16px] leading-snug text-[#5c5850]">{layer.body}</p>
              <p className="mt-5 border-t border-[#e4ddcf] pt-3.5 font-mono text-[12px] text-[#3a36db]">{layer.stat}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-5">
          <GraphExplorer />
        </Reveal>

        <Reveal className="mt-5 flex flex-wrap items-center gap-8 rounded-2xl bg-[#15140f] px-6 py-8 text-[#f5f2ea] sm:px-9">
          <div className="min-w-0 flex-[1_1_320px]">
            <p className="font-mono text-[12px] text-[#8f8cf5]">02.5</p>
            <h3 className="mt-2 text-[28px] font-medium leading-[1.08] tracking-[-0.03em] sm:text-[34px]">Ask it from the tools you already use.</h3>
            <p className="mt-2.5 max-w-[420px] text-[16px] leading-snug text-[#bdb7a9]">A read-only MCP server puts the same graph inside Claude and Cursor.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {MCP_TAGS.map((tag) => (
                <span key={tag} className="rounded-full border border-[#5c5850] px-2.5 py-1.5 font-mono text-[12px] text-[#bdb7a9]">{tag}</span>
              ))}
            </div>
          </div>
          <div className="min-w-0 flex-[1_1_420px] overflow-x-auto rounded-xl border border-[#38352d] bg-[#1f1d18] p-5 font-mono text-[13px] leading-[1.7] sm:text-[14px]">
            <p className="text-[#8f8cf5]">› why is DPDP §8(5) failing?</p>
            <dl className="mt-2">
              {MCP_ROWS.map(([k, v]) => (
                <div key={k} className="flex gap-3">
                  <dt className="w-16 shrink-0 text-[#bdb7a9]">{k}</dt>
                  <dd className="min-w-0">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
