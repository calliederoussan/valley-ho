"use client";

import React from "react";

/**
 * Single-select dropdown with a custom-styled listbox (not a native <select>).
 */
export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectProps {
  label?: string;
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

export function Select({ label, options = [], value, onChange, placeholder = "Select…", disabled = false }: SelectProps) {
  const [open, setOpen] = React.useState(false);
  const selected = options.find((o) => o.value === value);
  return (
    <div style={{ position: "relative", fontFamily: "'Inter', sans-serif", width: "100%", maxWidth: 320 }}>
      {label && <div style={{ fontSize: 12, fontWeight: 500, color: "var(--color-ink-500, #1F3327)", marginBottom: 6 }}>{label}</div>}
      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen((o) => !o)}
        style={{
          width: "100%",
          textAlign: "left",
          fontFamily: "'Inter', sans-serif",
          fontSize: 14,
          color: selected ? "var(--color-ink-500, #1F3327)" : "var(--text-muted, #3A3826)",
          background: "var(--color-sage-100, #F4F2E9)",
          border: "1px solid " + (open ? "var(--color-moss-500, #7FA33E)" : "var(--border-subtle, rgba(31,51,39,0.12))"),
          borderRadius: 4,
          padding: "10px 12px",
          cursor: disabled ? "not-allowed" : "pointer",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {selected ? selected.label : placeholder}
        <span style={{ fontSize: 10, color: "var(--color-moss-500, #7FA33E)", transform: open ? "rotate(180deg)" : "none" }}>▾</span>
      </button>
      {open && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            marginTop: 4,
            zIndex: 10,
            background: "var(--color-sage-100, #F4F2E9)",
            border: "1px solid var(--border-subtle, rgba(31,51,39,0.12))",
            borderRadius: 4,
            boxShadow: "0 4px 16px rgba(31,51,39,0.12)",
            overflow: "hidden",
          }}
        >
          {options.map((o) => (
            <div
              key={o.value}
              onClick={() => {
                onChange && onChange(o.value);
                setOpen(false);
              }}
              style={{
                padding: "9px 12px",
                fontSize: 14,
                cursor: "pointer",
                color: "var(--color-ink-500, #1F3327)",
                background: o.value === value ? "var(--color-sage-200, #E4E1D3)" : "transparent",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--color-sage-200, #E4E1D3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = o.value === value ? "var(--color-sage-200, #E4E1D3)" : "transparent";
              }}
            >
              {o.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}