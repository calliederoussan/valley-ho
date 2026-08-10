"use client";

import React from "react";

/**
 * On/off toggle for settings and preferences.
 */
export interface SwitchProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: React.ReactNode;
  disabled?: boolean;
}

export function Switch({ checked = false, onChange, label, disabled = false }: SwitchProps) {
  return (
    <label
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        fontFamily: "'Inter', sans-serif",
        fontSize: 14,
        color: "var(--color-ink-500, #1F3327)",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <span
        onClick={() => !disabled && onChange && onChange(!checked)}
        style={{
          width: 36,
          height: 20,
          borderRadius: 999,
          padding: 2,
          flexShrink: 0,
          background: checked ? "var(--color-moss-500, #7FA33E)" : "var(--color-sage-300, #D3CFB9)",
          display: "flex",
          justifyContent: checked ? "flex-end" : "flex-start",
          transition: "background-color 120ms ease",
        }}
      >
        <span style={{ width: 16, height: 16, borderRadius: "50%", background: "var(--color-sage-100, #F4F2E9)", transition: "transform 120ms ease" }} />
      </span>
      {label}
    </label>
  );
}