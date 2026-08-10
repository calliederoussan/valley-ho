"use client";

import React from "react";

const TONES = {
  neutral: { border: "var(--color-ink-500, #1F3327)" },
  moss: { border: "var(--color-moss-500, #7FA33E)" },
  clay: { border: "var(--color-clay-500, #A0300E)" },
} as const;

/**
 * Transient inline notification. Consumer controls placement/positioning
 * (e.g. a fixed corner stack) and dismiss timing.
 */
export interface ToastProps {
  message: React.ReactNode;
  tone?: "neutral" | "moss" | "clay";
  visible?: boolean;
  onDismiss?: () => void;
}

export function Toast({ message, tone = "neutral", visible = true, onDismiss }: ToastProps) {
  if (!visible) return null;
  const t = TONES[tone] || TONES.neutral;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        fontFamily: "'Inter', sans-serif",
        fontSize: 13,
        color: "var(--color-ink-500, #1F3327)",
        background: "var(--color-sage-100, #F4F2E9)",
        borderLeft: "3px solid " + t.border,
        borderRadius: 4,
        padding: "12px 14px",
        boxShadow: "0 4px 16px rgba(31,51,39,0.12)",
        maxWidth: 360,
      }}
    >
      <span style={{ flex: 1 }}>{message}</span>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss"
          style={{ border: "none", background: "none", cursor: "pointer", opacity: 0.6 }}
        >
          <svg width="10" height="10" viewBox="0 0 9 9" stroke="currentColor" strokeWidth="1.3">
            <path d="M1 1 L8 8 M8 1 L1 8" />
          </svg>
        </button>
      )}
    </div>
  );
}