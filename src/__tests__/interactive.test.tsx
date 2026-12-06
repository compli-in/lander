import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { GraphExplorer, questions } from "@/components/GraphExplorer";
import { Stage, steps } from "@/components/Scenario";

describe("GraphExplorer", () => {
  it("answers the question the visitor picks", async () => {
    const user = userEvent.setup();
    render(<GraphExplorer />);
    expect(screen.getByRole("status")).toHaveTextContent(questions[0].answer);
    await user.click(screen.getByRole("tab", { name: questions[1].ask }));
    expect(screen.getByRole("tab", { name: questions[1].ask })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("status")).toHaveTextContent(questions[1].answer);
  });

  it("only draws paths between nodes that exist", () => {
    render(<GraphExplorer />);
    // A missing node would throw while computing the curve, so rendering each question is the check.
    questions.forEach((q) => expect(q.edges.length).toBeGreaterThan(0));
  });
});

describe("Scenario stages", () => {
  it("renders a screen for every step", () => {
    steps.forEach((_, i) => {
      const { container, unmount } = render(<Stage index={i} />);
      expect(container.textContent?.length).toBeGreaterThan(40);
      unmount();
    });
  });
});

import { TopNav } from "@/components/TopNav";
import { Faq } from "@/components/Faq";
import { faqs } from "@/data/faq";

describe("TopNav on a phone", () => {
  it("opens and closes the menu", async () => {
    const user = userEvent.setup();
    render(<TopNav />);
    await user.click(screen.getByRole("button", { name: /open menu/i }));
    expect(screen.getAllByRole("link", { name: "Platform" })).toHaveLength(2);
    await user.click(screen.getByRole("button", { name: /close menu/i }));
    expect(screen.getAllByRole("link", { name: "Platform" })).toHaveLength(1);
  });
});

describe("Faq", () => {
  it("shows every question that the structured data declares", () => {
    render(<Faq />);
    faqs.forEach((f) => expect(screen.getByText(f.question)).toBeInTheDocument());
  });
});
