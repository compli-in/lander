export const colors = {
  bg: "#faf6ef",
  bgCard: "#ffffff",
  border: "#e5dfd7",
  text: "#111113",
  textDim: "#343438",
  textMuted: "#5c5c62",
  accent: "#111113",
  accentCta: "#111113",
  warm: "#b45309",
  cream: "#faf6ef",
  pass: "#059669",
  med: "#d97706",
  high: "#dc2626",
  bgDeep: "#ffffff",
} as const;

export const durations = {
  tickerCycle: 2000,
  tickerTotal: 6000,
  scanSequence: 12000,
  stepPulse: 600,
} as const;

export const easings = {
  standard: "cubic-bezier(0.4, 0, 0.2, 1)",
  emphasized: "cubic-bezier(0.2, 0, 0, 1)",
} as const;
