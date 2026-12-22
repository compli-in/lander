export const colors = {
  bg: "#f5f2ea",
  bgCard: "#ffffff",
  border: "#d6cebf",
  text: "#15140f",
  textDim: "#5c5850",
  textMuted: "#5c5850",
  accent: "#3a36db",
  accentCta: "#15140f",
  warm: "#b45309",
  cream: "#f5f2ea",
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
