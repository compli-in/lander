import { ReactNode } from "react";
import { GraphExplorer } from "./GraphExplorer";
import { Heading, Reveal } from "./ui";

const COS = Math.cos(Math.PI / 6);
const SIN = Math.sin(Math.PI / 6);

/** Projects a point in 3D onto the page, isometric, centred in a 240 by 200 drawing. */
function iso(x: number, y: number, z: number): string {
  return `${(120 + (x - y) * COS).toFixed(1)},${(118 + (x + y) * SIN - z).toFixed(1)}`;
}

/** A flat square of side `size` at height `z`. */
function plane(size: number, z: number): string {
  const h = size / 2;
  return [iso(-h, -h, z), iso(h, -h, z), iso(h, h, z), iso(-h, h, z)].join(" ");
}

const STROKE = { fill: "none", stroke: "currentColor", strokeWidth: 1, strokeLinejoin: "round" as const };

function Figure({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 240 200" className="h-44 w-full text-white/55" aria-hidden="true">
      {children}
    </svg>
  );
}

/** Many thin strata: everything that was ever known, in order. */
function LakeFigure() {
  return (
    <Figure>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <polygon key={i} points={plane(120, i * 11 - 26)} {...STROKE} strokeOpacity={0.3 + i * 0.1} fill="#0a0a0b" fillOpacity="0.85" />
      ))}
      <polygon points={plane(120, 40)} fill="var(--accent)" fillOpacity="0.12" stroke="var(--accent)" strokeWidth="1" />
    </Figure>
  );
}

/** A lattice of typed cells. */
function OntologyFigure() {
  const cells: ReactNode[] = [];
  for (let a = -1; a <= 1; a++) {
    for (let b = -1; b <= 1; b++) {
      const cx = a * 44;
      const cy = b * 44;
      const tall = (a + b) % 2 === 0;
      const z = tall ? 26 : 0;
      const h = 15;
      cells.push(
        <g key={`${a}${b}`}>
          {tall && [[-h, h], [h, h], [h, -h]].map(([x, y], i) => <polyline key={i} points={`${iso(cx + x, cy + y, 0)} ${iso(cx + x, cy + y, z)}`} {...STROKE} strokeOpacity="0.5" />)}
          <polygon
            points={[iso(cx - h, cy - h, z), iso(cx + h, cy - h, z), iso(cx + h, cy + h, z), iso(cx - h, cy + h, z)].join(" ")}
            {...STROKE}
            fill={a === 0 && b === 0 ? "var(--accent)" : "#0a0a0b"}
            fillOpacity={a === 0 && b === 0 ? 0.14 : 0.9}
            stroke={a === 0 && b === 0 ? "var(--accent)" : "currentColor"}
          />
        </g>
      );
    }
  }
  return (
    <Figure>
      <polygon points={plane(170, 0)} {...STROKE} strokeOpacity="0.25" strokeDasharray="2 4" />
      {cells}
    </Figure>
  );
}

/** Nodes raised off a plane and joined up. */
function GraphFigure() {
  const nodes: [number, number, number][] = [[-50, -40, 30], [10, -55, 52], [55, -10, 24], [-20, 5, 62], [40, 45, 44], [-55, 40, 20], [0, 55, 34]];
  const edges: [number, number][] = [[0, 1], [1, 2], [0, 3], [1, 3], [3, 4], [2, 4], [3, 5], [4, 6], [5, 6]];
  return (
    <Figure>
      <polygon points={plane(170, 0)} {...STROKE} strokeOpacity="0.25" />
      {nodes.map(([x, y, z], i) => (
        <polyline key={i} points={`${iso(x, y, 0)} ${iso(x, y, z)}`} {...STROKE} strokeOpacity="0.25" strokeDasharray="2 3" />
      ))}
      {edges.map(([a, b], i) => {
        const hot = (a === 1 && b === 3) || (a === 3 && b === 4);
        return <polyline key={i} points={`${iso(...nodes[a])} ${iso(...nodes[b])}`} {...STROKE} stroke={hot ? "var(--accent)" : "currentColor"} strokeOpacity={hot ? 1 : 0.6} />;
      })}
      {nodes.map((n, i) => {
        const [x, y] = iso(...n).split(",").map(Number);
        const hot = i === 1 || i === 3 || i === 4;
        return <circle key={i} cx={x} cy={y} r="3.4" fill={hot ? "var(--accent)" : "#0a0a0b"} stroke={hot ? "var(--accent)" : "currentColor"} />;
      })}
    </Figure>
  );
}

/** Five agents around the graph, each on its own track. */
function AgentsFigure() {
  const ring = (r: number, z: number) => Array.from({ length: 49 }, (_, i) => iso(Math.cos((i / 48) * Math.PI * 2) * r, Math.sin((i / 48) * Math.PI * 2) * r, z)).join(" ");
  return (
    <Figure>
      <polyline points={ring(86, 0)} {...STROKE} strokeOpacity="0.3" />
      <polyline points={ring(56, 0)} {...STROKE} strokeOpacity="0.2" strokeDasharray="2 4" />
      <polygon points={plane(40, 0)} {...STROKE} />
      <polygon points={plane(40, 14)} {...STROKE} fill="#0a0a0b" />
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2 + 0.5;
        const x = Math.cos(a) * 86;
        const y = Math.sin(a) * 86;
        const h = 7;
        return (
          <g key={i}>
            <polyline points={`${iso(x, y, 0)} ${iso(x, y, 22)}`} {...STROKE} strokeOpacity="0.4" />
            <polygon points={[iso(x - h, y - h, 22), iso(x + h, y - h, 22), iso(x + h, y + h, 22), iso(x - h, y + h, 22)].join(" ")} fill="var(--accent)" fillOpacity={i === 0 ? 0.9 : 0.14} stroke="var(--accent)" strokeWidth="1" />
          </g>
        );
      })}
    </Figure>
  );
}

const LAYERS = [
  {
    fig: "Fig 2.1",
    name: "Context lake",
    figure: <LakeFigure />,
    body: "Scans, spreadsheets, policies, evidence files and people's answers all land here. Each fact keeps its source and its date, and nothing is overwritten.",
    stat: "Any past date can be replayed",
  },
  {
    fig: "Fig 2.2",
    name: "Ontology",
    figure: <OntologyFigure />,
    body: "A typed model of what compliance is made of: 120 kinds of asset, 89 kinds of fact, and how regulations, controls and rules relate. Indian regulation is modelled first.",
    stat: "172 requirements · 101 shared controls",
  },
  {
    fig: "Fig 2.3",
    name: "Knowledge graph",
    figure: <GraphFigure />,
    body: "Your company, connected: regulation to requirement to control to rule to system to fact to owner. Every status is a path you can walk in three clicks.",
    stat: "Pass, fail or no data. Never a guess",
  },
  {
    fig: "Fig 2.4",
    name: "Agents",
    figure: <AgentsFigure />,
    body: "Five agents read the graph around the clock and propose the next step as a typed action with its reasoning. A named person approves.",
    stat: "Approve in the app or in Slack",
  },
];

/** The platform: the graph you can question, then the four layers it stands on. */
export function Platform() {
  return (
    <section id="platform" className="relative border-t border-[color:var(--hair)] bg-[color:var(--bg-deep)] px-6 py-28 text-[color:var(--text)]">
      <div className="mx-auto max-w-6xl">
        <Heading index="02" label="The platform" title={<>Agents are only as good as <em>what they know.</em></>}>
          A language model on its own guesses. So we built the knowing first: a knowledge graph of your company that an agent
          can question, and that can show its working. Ask it something.
        </Heading>

        <Reveal>
          <GraphExplorer />
        </Reveal>

        <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-[color:var(--hair)] bg-[color:var(--hair)] sm:grid-cols-2 lg:grid-cols-4">
          {LAYERS.map((layer, i) => (
            <Reveal key={layer.name} delay={i * 0.08} className="flex flex-col bg-[color:var(--bg-deep)] p-6">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[color:var(--text-muted)]">{layer.fig}</p>
              {layer.figure}
              <h3 className="mt-2 text-[17px] font-medium text-[color:var(--text)]">{layer.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[color:var(--text-dim)]">{layer.body}</p>
              <p className="mt-5 border-t border-[color:var(--hair)] pt-4 text-[12.5px] text-[color:var(--text-muted)]">{layer.stat}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
