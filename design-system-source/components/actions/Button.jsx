import React from 'react';

const BASE = {
  fontFamily: "'Inter', sans-serif",
  fontWeight: 500,
  border: 'none',
  borderRadius: 4,
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  transition: 'background-color 120ms ease, color 120ms ease, border-color 120ms ease',
};

const SIZES = {
  sm: { fontSize: 13, padding: '8px 14px' },
  md: { fontSize: 14, padding: '11px 20px' },
  lg: { fontSize: 15, padding: '14px 26px' },
};

const VARIANTS = {
  primary: {
    background: 'var(--color-ink-500, #1F3327)',
    color: 'var(--color-sage-100, #F4F2E9)',
    border: '1px solid var(--color-ink-500, #1F3327)',
  },
  secondary: {
    background: 'transparent',
    color: 'var(--color-ink-500, #1F3327)',
    border: '1px solid var(--color-ink-500, #1F3327)',
  },
  ghost: {
    background: 'transparent',
    color: 'var(--color-moss-500, #7FA33E)',
    border: '1px solid transparent',
    padding: 0,
  },
};

export function Button({ variant = 'primary', size = 'md', disabled = false, children, onClick, type = 'button' }) {
  const [hover, setHover] = React.useState(false);
  const variantStyle = VARIANTS[variant] || VARIANTS.primary;
  const sizeStyle = variant === 'ghost' ? { fontSize: SIZES[size].fontSize } : SIZES[size];
  const hoverStyle = !disabled && hover
    ? variant === 'primary'
      ? { background: 'var(--color-ink-600, #172619)', borderColor: 'var(--color-ink-600, #172619)' }
      : variant === 'secondary'
      ? { background: 'var(--color-sage-100, #F4F2E9)' }
      : { textDecoration: 'underline' }
    : {};
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ ...BASE, ...sizeStyle, ...variantStyle, ...hoverStyle, opacity: disabled ? 0.45 : 1, cursor: disabled ? 'not-allowed' : 'pointer' }}
    >
      {children}
    </button>
  );
}
