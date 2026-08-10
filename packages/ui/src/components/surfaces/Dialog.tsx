"use client";

import React from "react";

/**
 * Modal overlay for confirmations and focused tasks. Renders nothing when
 * closed; pass footer buttons (e.g. Button primary/secondary) explicitly.
 */
export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function Dialog({ open, onClose, title, children, footer }: DialogProps) {
  if (!open) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(31,51,39,0.45)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "var(--color-sage-100, #F4F2E9)",
          borderRadius: 6,
          padding: 28,
          width: 420,
          maxWidth: "90vw",
          fontFamily: "'Inter', sans-serif",
        }}
      >
        {title && (
          <div
            style={{
              fontFamily: "'Fraunces', serif",
              fontStyle: "italic",
              fontWeight: 500,
              fontSize: 22,
              color: "var(--color-ink-500, #1F3327)",
              marginBottom: 12,
            }}
          >
            {title}
          </div>
        )}
        <div style={{ fontSize: 14, color: "var(--text-muted, #3A3826)", lineHeight: 1.6, marginBottom: footer ? 24 : 0 }}>{children}</div>
        {footer && <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>{footer}</div>}
      </div>
    </div>
  );
}