"use client";

import React from "react";

/**
 * Removable label chip for filters, selections, or applied categories.
 */
export interface TagProps {
  children: React.ReactNode;
  onRemove?: () => void;
  tone?: "neutral" | "moss" | "clay";
}

export function Tag({ children, onRemove, tone = "neutral" }: TagProps) {
  const bg =
    tone === "moss"
      ? "var(--color-moss-100, #F1F3E6)"
      : tone === "clay"
        ? "var(--color-clay-100, #F4D8CB)"
        : "var(--color-sage-100, #F4F2E9)";
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        fontFamily: "'Inter', sans-serif",
        fontSize: 13,
        color: "var(--color-ink-500, #1F3327)",
        background: bg,
        border: "1px solid var(--border-subtle, rgba(31,51,39,0.12))",
        borderRadius: 4,
        padding: "5px 6px 5px 10px",
      }}
    >
      {children}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label="Remove"
          style={{
            border: "none",
            background: "none",
            cursor: "pointer",
            padding: 2,
            color: "var(--color-ink-500, #1F3327)",
            display: "inline-flex",
            opacity: 0.6,
          }}
        >
          <svg width="9" height="9" viewBox="0 0 9 9" stroke="currentColor" strokeWidth="1.3">
            <path d="M1 1 L8 8 M8 1 L1 8" />
          </svg>
        </button>
      )}
    </span>
  );
}