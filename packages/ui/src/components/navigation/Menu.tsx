"use client";

import React from "react";

export interface MenuItem {
  label: string;
  onSelect?: () => void;
  disabled?: boolean;
}

/**
 * Click-triggered dropdown menu of actions, anchored to a trigger element.
 * Intentional addition — not in the base brief, added because the brand's
 * multi-page nav needs an overflow/action menu pattern.
 */
export interface MenuProps {
  trigger: React.ReactNode;
  items: MenuItem[];
  align?: "left" | "right";
}

export function Menu({ trigger, items = [], align = "left" }: MenuProps) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);
  return (
    <div ref={ref} style={{ position: "relative", display: "inline-block", fontFamily: "'Inter', sans-serif" }}>
      <span onClick={() => setOpen((o) => !o)} style={{ cursor: "pointer" }}>
        {trigger}
      </span>
      {open && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            marginTop: 6,
            ...({ [align]: 0 } as React.CSSProperties),
            minWidth: 180,
            zIndex: 10,
            background: "var(--color-sage-100, #F4F2E9)",
            border: "1px solid var(--border-subtle, rgba(31,51,39,0.12))",
            borderRadius: 4,
            boxShadow: "0 4px 16px rgba(31,51,39,0.12)",
            overflow: "hidden",
            padding: 4,
          }}
        >
          {items.map((it, i) => (
            <div
              key={i}
              onClick={() => {
                if (!it.disabled) {
                  it.onSelect && it.onSelect();
                  setOpen(false);
                }
              }}
              style={{
                padding: "9px 10px",
                fontSize: 14,
                borderRadius: 3,
                cursor: it.disabled ? "not-allowed" : "pointer",
                color: it.disabled ? "var(--color-ink-300, #93A296)" : "var(--color-ink-500, #1F3327)",
              }}
              onMouseEnter={(e) => {
                if (!it.disabled) e.currentTarget.style.background = "var(--color-sage-200, #E4E1D3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              {it.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}