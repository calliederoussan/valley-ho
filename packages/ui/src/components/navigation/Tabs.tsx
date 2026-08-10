"use client";

import React from "react";

export interface TabItem {
  label: string;
  value: string;
}

/**
 * Underline-style tab navigation for switching between views within a page.
 */
export interface TabsProps {
  tabs: TabItem[];
  value: string;
  onChange?: (value: string) => void;
}

export function Tabs({ tabs = [], value, onChange }: TabsProps) {
  return (
    <div style={{ display: "flex", gap: 24, borderBottom: "1px solid var(--border-subtle, rgba(31,51,39,0.12))", fontFamily: "'Inter', sans-serif" }}>
      {tabs.map((t) => {
        const active = t.value === value;
        return (
          <button
            key={t.value}
            onClick={() => onChange && onChange(t.value)}
            style={{
              border: "none",
              background: "none",
              cursor: "pointer",
              padding: "10px 0",
              marginBottom: -1,
              fontSize: 14,
              fontWeight: 500,
              color: active ? "var(--color-ink-500, #1F3327)" : "var(--text-muted, #3A3826)",
              borderBottom: "2px solid " + (active ? "var(--color-moss-500, #7FA33E)" : "transparent"),
            }}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}