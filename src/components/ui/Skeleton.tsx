import React from 'react';

interface SkeletonProps {
  width?: string;
  height?: string;
  borderRadius?: string;
  count?: number;
  gap?: string;
  style?: React.CSSProperties;
}

export function Skeleton({ 
  width = '100%', 
  height = '1rem', 
  borderRadius = 'var(--radius-md)', 
  count = 1,
  gap = 'var(--space-3)',
  style 
}: SkeletonProps) {
  const items = Array.from({ length: count });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap }}>
      {items.map((_, i) => (
        <div
          key={i}
          className="animate-shimmer"
          role="status"
          aria-label="Carregando..."
          style={{
            width,
            height,
            borderRadius,
            ...style,
          }}
        />
      ))}
    </div>
  );
}

// Presets para uso rápido
export function SkeletonCard() {
  return (
    <div style={{
      background: 'var(--color-surface-elevated)',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--color-border)',
      padding: 'var(--space-6)',
    }}>
      <Skeleton height="0.875rem" width="40%" style={{ marginBottom: 'var(--space-3)' }} />
      <Skeleton height="2.5rem" width="60%" style={{ marginBottom: 'var(--space-2)' }} />
      <Skeleton height="0.875rem" width="30%" />
    </div>
  );
}

export function SkeletonTable({ rows = 4 }: { rows?: number }) {
  return (
    <div style={{
      background: 'var(--color-surface-elevated)',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--color-border)',
      overflow: 'hidden',
    }}>
      <div style={{ padding: 'var(--space-5) var(--space-6)', borderBottom: '1px solid var(--color-border)', background: 'var(--color-surface)' }}>
        <Skeleton height="0.875rem" width="80%" />
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} style={{ padding: 'var(--space-5) var(--space-6)', borderBottom: i < rows - 1 ? '1px solid var(--color-border)' : 'none' }}>
          <Skeleton height="0.875rem" width={`${60 + Math.random() * 30}%`} />
        </div>
      ))}
    </div>
  );
}
