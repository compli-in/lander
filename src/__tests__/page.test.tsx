import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

describe("Home page", () => {
  it("renders nav, hero, the story, platform, agents, trust, comparison, how-it-works and the form", () => {
    render(<Home />);
    expect(screen.getByRole("navigation")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/runs itself/i);
    expect(screen.getByRole("heading", { name: /one tuesday night, on the record/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /agents are only as good as what they know/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /context lake/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /five agents/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /careful by design/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /start with one read-only connection/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/work email/i)).toBeInTheDocument();
  });
});
