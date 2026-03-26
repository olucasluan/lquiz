import React from 'react';

type BadgeVariant = 'default' | 'success' | 'error' | 'warning' | 'info' | 'primary' | 'secondary';
type BadgeSize = 'sm' | 'md';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
}

const variantStyles: Record<BadgeVariant, React.CSSProperties> = {
  default: { background: 'var(--color-surface)', color: 'var(--color-text-main)', border: '1px solid var(--color-border)' },
  success: { background: 'var(--color-success)', color: '#fff', border: 'none' },
  error: { background: 'var(--color-error)', color: '#fff', border: 'none' },
  warning: { background: 'var(--color-warning)', color: '#fff', border: 'none' },
  info: { background: 'var(--color-info)', color: '#fff', border: 'none' },
  primary: { background: 'var(--color-primary-light)', color: 'var(--color-primary)', border: 'none' },
  secondary: { background: 'var(--color-secondary-light)', color: 'var(--color-secondary)', border: 'none' },
};

const sizeStyles: Record<BadgeSize, React.CSSProperties> = {
  sm: { padding: '2px var(--space-2)', fontSize: 'var(--text-xs)' },
  md: { padding: 'var(--space-1) var(--space-3)', fontSize: 'var(--text-sm)' },
};

export function Badge({ variant = 'default', size = 'sm', dot, children, style, ...props }: BadgeProps) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 'var(--space-1)',
        borderRadius: 'var(--radius-full)',
        fontWeight: 600,
        whiteSpace: 'nowrap',
        lineHeight: 1.4,
        ...variantStyles[variant],
        ...sizeStyles[size],
        ...style,
      }}
      {...props}
    >
      {dot && (
        <span style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          backgroundColor: 'currentColor',
          flexShrink: 0,
        }} />
      )}
      {children}
    </span>
  );
}
