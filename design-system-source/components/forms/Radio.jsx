import React from 'react';

export function Radio({ checked = false, onChange, label, name, disabled = false }) {
  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontFamily: "'Inter', sans-serif", fontSize: 14, color: 'var(--color-ink-500, #1F3327)', cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1 }}>
      <span
        onClick={() => !disabled && onChange && onChange()}
        role="radio"
        aria-checked={checked}
        style={{
          width: 18, height: 18, borderRadius: '50%', flexShrink: 0,
          border: '1px solid ' + (checked ? 'var(--color-moss-500, #7FA33E)' : 'var(--color-ink-300, #93A296)'),
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        }}
      >
        {checked && <span style={{ width: 9, height: 9, borderRadius: '50%', background: 'var(--color-moss-500, #7FA33E)' }} />}
      </span>
      {label}
    </label>
  );
}
