import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

describe("Home page", () => {
  it("renders nav, hero, the story, platform, agents, trust, comparison, how-it-works and the form", () => {
    render(<Home />);
    expect(screen.getByRole("navigation")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/stay compliant with india’s data laws/i);
    expect(screen.getByRole("heading", { name: /what happens when something goes wrong/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /what compli does for you every day/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /remembers everything/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /five ai agents/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /safe by design/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /getting started takes one read-only connection/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/work email/i)).toBeInTheDocument();
  });
});
