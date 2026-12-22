import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

describe("Home page", () => {
  it("renders nav, hero, the story, platform, agents, trust, comparison, how-it-works and the form", () => {
    render(<Home />);
    expect(screen.getByRole("navigation")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/finding the gap is only half the job/i);
    expect(screen.getByRole("heading", { name: /a tuesday night at acme fintech/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /every answer shows where it came from/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /five agents collect and draft/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /careful by design/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /built in india/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /one finding, three kinds of work/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/work email/i)).toBeInTheDocument();
  });
});
