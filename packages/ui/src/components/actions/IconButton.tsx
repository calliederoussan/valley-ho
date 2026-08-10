"use client";

import React from "react";

/**
 * Square icon-only button for toolbars and compact actions. Always pass an
 * ariaLabel since there is no visible text.
 */
export interface IconButtonProps {
  icon: React.ReactNode;
  ariaLabel: string;
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  onClick?: () => void;
}

export function IconButton({
  icon,
  ariaLabel,
  variant = "secondary",
  size = "md",
  disabled = false,
  onClick,
}: IconButtonProps) {
  const [hover, setHover] = React.useState(false);
  const dims = { sm: 30, md: 38, lg: 46 }[size];
  const isPrimary = variant === "primary";
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: dims,
        height: dims,
        borderRadius: 4,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.45 : 1,
        border: isPrimary ? "none" : "1px solid var(--color-ink-500, #1F3327)",
        background: isPrimary
          ? hover
            ? "var(--color-ink-600, #172619)"
            : "var(--color-ink-500, #1F3327)"
          : hover
            ? "var(--color-sage-100, #F4F2E9)"
            : "transparent",
        color: isPrimary ? "var(--color-sage-100, #F4F2E9)" : "var(--color-ink-500, #1F3327)",
        transition: "background-color 120ms ease",
      }}
    >
      {icon}
    </button>
  );
}