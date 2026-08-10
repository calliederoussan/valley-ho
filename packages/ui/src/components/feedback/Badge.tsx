"use client";

import React from "react";

const TONES = {
  neutral: { color: "var(--color-ink-500, #1F3327)", background: "var(--color-sage-200, #E4E1D3)" },
  moss: { color: "var(--color-moss-700, #4A6025)", background: "var(--color-moss-100, #F1F3E6)" },
  clay: { color: "var(--color-clay-600, #7E250B)", background: "var(--color-clay-100, #F4D8CB)" },
} as const;

/**
 * Small status/category label. Uppercase, matches the brand's eyebrow-label
 * treatment.
 */
export interface BadgeProps {
  children: React.ReactNode;
  tone?: "neutral" | "moss" | "clay";
}

export function Badge({ children, tone = "neutral" }: BadgeProps) {
  const t = TONES[tone] || TONES.neutral;
  return (
    <span
      style={{
        display: "inline-block",
        fontFamily: "'Inter', sans-serif",
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: "0.05em",
        textTransform: "uppercase",
        padding: "4px 8px",
        borderRadius: 3,
        color: t.color,
        background: t.background,
      }}
    >
      {children}
    </span>
  );
}