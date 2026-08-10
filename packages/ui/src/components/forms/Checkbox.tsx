"use client";

import React from "react";

/**
 * Boolean checkbox with label.
 */
export interface CheckboxProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: React.ReactNode;
  disabled?: boolean;
}

export function Checkbox({ checked = false, onChange, label, disabled = false }: CheckboxProps) {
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
          width: 18,
          height: 18,
          borderRadius: 3,
          flexShrink: 0,
          border: "1px solid " + (checked ? "var(--color-moss-500, #7FA33E)" : "var(--color-ink-300, #93A296)"),
          background: checked ? "var(--color-moss-500, #7FA33E)" : "transparent",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {checked && (
          <svg width="11" height="9" viewBox="0 0 11 9" fill="none" stroke="var(--color-sage-100, #F4F2E9)" strokeWidth="1.6">
            <path d="M1 4.5 L4 7.5 L10 1" />
          </svg>
        )}
      </span>
      {label}
    </label>
  );
}