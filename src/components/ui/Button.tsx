import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'md', fullWidth = false, children, ...props }, ref) => {
    
    const baseStyle = {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'var(--radius-full)',
      fontWeight: 600,
      fontFamily: 'inherit',
      width: fullWidth ? '100%' : 'auto',
      cursor: props.disabled ? 'not-allowed' : 'pointer',
      opacity: props.disabled ? 0.6 : 1,
    };

    const variants = {
      primary: { background: 'var(--color-primary)', color: '#fff', border: 'none', boxShadow: 'var(--shadow-sm)' },
      secondary: { background: 'var(--color-secondary)', color: '#fff', border: 'none', boxShadow: 'var(--shadow-sm)' },
      outline: { background: 'transparent', color: 'var(--color-primary)', border: '2px solid var(--color-primary)' },
      ghost: { background: 'transparent', color: 'var(--color-text-main)', border: '2px solid transparent' }
    };

    const sizes = {
      sm: { padding: '0.5rem 1rem', fontSize: '0.875rem' },
      md: { padding: '0.75rem 1.5rem', fontSize: '1rem' },
      lg: { padding: '1rem 2rem', fontSize: '1.125rem' }
    };

    return (
      <button
        ref={ref}
        className={`hover-lift active-press ${className}`}
        style={{ ...baseStyle, ...variants[variant], ...sizes[size] }}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';
