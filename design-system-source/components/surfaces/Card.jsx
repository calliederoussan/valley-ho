import React from 'react';

export function Card({ children, padding = 24, bordered = true, background = 'var(--color-sage-100, #F4F2E9)' }) {
  return (
    <div
      style={{
        background,
        borderRadius: 4,
        padding,
        border: bordered ? '1px solid var(--border-subtle, rgba(31,51,39,0.12))' : 'none',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {children}
    </div>
  );
}
