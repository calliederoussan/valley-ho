"use client";

import React from "react";

/**
 * Single-line text field with label and optional error state.
 */
export interface InputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  error?: string;
  disabled?: boolean;
}

export function Input({ label, placeholder, value, onChange, type = "text", error, disabled = false }: InputProps) {
  const [focused, setFocused] = React.useState(false);
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 6, fontFamily: "'Inter', sans-serif", width: "100%", maxWidth: 320 }}>
      {label && <span style={{ fontSize: 12, fontWeight: 500, color: "var(--color-ink-500, #1F3327)" }}>{label}</span>}
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 14,
          color: "var(--color-ink-500, #1F3327)",
          background: disabled ? "var(--color-sage-200, #E4E1D3)" : "var(--color-sage-100, #F4F2E9)",
          border:
            "1px solid " +
            (error ? "var(--color-clay-500, #A0300E)" : focused ? "var(--color-moss-500, #7FA33E)" : "var(--border-subtle, rgba(31,51,39,0.12))"),
          borderRadius: 4,
          padding: "10px 12px",
          outline: "none",
        }}
      />
      {error && <span style={{ fontSize: 11, color: "var(--color-clay-500, #A0300E)" }}>{error}</span>}
    </label>
  );
}