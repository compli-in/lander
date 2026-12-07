import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Analytics } from "@/components/Analytics";

describe("Analytics", () => {
  beforeEach(() => window.localStorage.clear());

  it("renders nothing when no measurement id is configured", () => {
    const { container } = render(<Analytics />);
    expect(container).toBeEmptyDOMElement();
  });

  it("asks first, and remembers a refusal without asking again", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<Analytics measurementId="G-TEST" />);
    await user.click(await screen.findByRole("button", { name: /no thanks/i }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(window.localStorage.getItem("compli-analytics-consent")).toBe("denied");
    unmount();
    render(<Analytics measurementId="G-TEST" />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("remembers an acceptance", async () => {
    const user = userEvent.setup();
    render(<Analytics measurementId="G-TEST" />);
    await user.click(await screen.findByRole("button", { name: /allow analytics/i }));
    expect(window.localStorage.getItem("compli-analytics-consent")).toBe("granted");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
