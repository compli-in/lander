export const colors = {
  bg: "#0a0a0b",
  bgCard: "#111113",
  border: "#222226",
  text: "#ededed",
  textDim: "#a1a1a6",
  textMuted: "#8b8b93",
  accent: "#7dd3fc",
  accentCta: "#ededed",
  warm: "#b45309",
  cream: "#f7f6f2",
  pass: "#3ecf8e",
  med: "#f5b544",
  high: "#f2555a",
  bgDeep: "#070708",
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
