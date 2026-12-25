import { GraphExplorer } from "./GraphExplorer";
import { Heading, Reveal } from "./ui";

/** The platform: pick a question and follow the chain of proof behind the answer. */
export function Platform() {
  return (
    <section id="platform" className="relative border-b border-[#e5dfd7] bg-white px-4 py-18 text-[#111113] sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <Heading index="02" label="The platform" title={<>Every answer shows <em>where it came from.</em></>}>
          Pick a question and follow the proof.
        </Heading>

        <Reveal>
          <GraphExplorer />
        </Reveal>
      </div>
    </section>
  );
}
