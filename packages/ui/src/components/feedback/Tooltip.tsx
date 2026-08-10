"use client";

import React from "react";

/**
 * Hover label for supplemental context on an icon or truncated control.
 */
export interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
  position?: "top" | "bottom";
}

export function Tooltip({ content, children, position = "top" }: TooltipProps) {
  const [visible, setVisible] = React.useState(false);
  const posStyle: React.CSSProperties =
    position === "top"
      ? { bottom: "100%", left: "50%", transform: "translateX(-50%)", marginBottom: 6 }
      : { top: "100%", left: "50%", transform: "translateX(-50%)", marginTop: 6 };
  return (
    <span
      style={{ position: "relative", display: "inline-block" }}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      {visible && (
        <span
          style={{
            position: "absolute",
            ...posStyle,
            whiteSpace: "nowrap",
            zIndex: 20,
            background: "var(--color-ink-500, #1F3327)",
            color: "var(--color-sage-100, #F4F2E9)",
            fontFamily: "'Inter', sans-serif",
            fontSize: 12,
            padding: "6px 10px",
            borderRadius: 4,
          }}
        >
          {content}
        </span>
      )}
    </span>
  );
}