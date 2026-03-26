import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  elevation?: 'none' | 'sm' | 'md' | 'lg';
  noPadding?: boolean;
  interactive?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className = '', elevation = 'sm', noPadding = false, interactive = false, children, ...props }, ref) => {
    
    const elevations = {
      none: { boxShadow: 'none' },
      sm: { boxShadow: 'var(--shadow-sm)' },
      md: { boxShadow: 'var(--shadow-md)' },
      lg: { boxShadow: 'var(--shadow-lg)' }
    };

    const baseStyle = {
      background: 'var(--color-surface-elevated)',
      borderRadius: 'var(--radius-lg)',
      padding: noPadding ? '0' : '1.5rem',
      border: '1px solid var(--color-border)',
      transition: interactive ? 'transform 0.2s ease, box-shadow 0.2s ease' : 'none',
      cursor: interactive ? 'pointer' : 'default'
    };

    return (
      <div
        ref={ref}
        className={`${interactive ? 'hover-lift' : ''} ${className}`}
        style={{ ...baseStyle, ...elevations[elevation] }}
        {...props}
      >
        {children}
      </div>
    );
  }
);
Card.displayName = 'Card';
