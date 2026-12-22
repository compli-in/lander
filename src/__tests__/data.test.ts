import { describe, it, expect } from "vitest";
import { agents } from "@/components/Agents";
import { steps } from "@/components/Scenario";

describe("content", () => {
  it("tells the story in seven steps, each with a screen", () => {
    expect(steps).toHaveLength(7);
    steps.forEach((s) => {
      expect(s.title).toBeTruthy();
      expect(s.window).toBeTruthy();
    });
  });

  it("has five agents and only the scanner acts by itself", () => {
    expect(agents).toHaveLength(5);
    expect(agents.filter((a) => a.auto).map((a) => a.name)).toEqual(["Scanner"]);
  });
});
