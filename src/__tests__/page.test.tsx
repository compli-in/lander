import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

describe("Home page", () => {
  it("renders the hero, steps, product, India band, guides, questions and the form", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/compliance,\s*handled/i);
    for (const name of [/from gaps to green/i, /runs in the background/i, /built for india/i, /guides for indian teams/i, /^questions$/i]) {
      expect(screen.getByRole("heading", { name })).toBeInTheDocument();
    }
    expect(screen.getByLabelText(/work email/i)).toBeInTheDocument();
  });
});
