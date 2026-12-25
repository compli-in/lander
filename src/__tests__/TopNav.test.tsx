import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { TopNav } from "@/components/TopNav";

describe("TopNav", () => {
  it("renders brand + all nav links + CTA", () => {
    render(<TopNav />);
    expect(screen.getByRole("link", { name: /compli\.in home/i })).toBeInTheDocument();
    ["Story", "Platform", "Agents", "How it Works", "Blog"].forEach(l =>
      expect(screen.getByRole("link", { name: l })).toBeInTheDocument(),
    );
    expect(screen.getByRole("link", { name: /request early access/i })).toBeInTheDocument();
  });

  it("is a nav landmark", () => {
    render(<TopNav />);
    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });
});
