import React from 'react';

interface ProgressBarProps {
  value: number; // 0-100
  max?: number;
  height?: string;
  color?: string;
  showLabel?: boolean;
  animated?: boolean;
  style?: React.CSSProperties;
}

export function ProgressBar({ 
  value, 
  max = 100, 
  height = '8px', 
  color = 'var(--color-primary)', 
  showLabel = false,
  animated = true,
  style 
}: ProgressBarProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div style={{ width: '100%', ...style }}>
      {showLabel && (
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          marginBottom: 'var(--space-2)', 
          fontSize: 'var(--text-sm)', 
          fontWeight: 600 
        }}>
          <span style={{ color: 'var(--color-text-muted)' }}>Progresso</span>
          <span style={{ color: 'var(--color-text-main)' }}>{Math.round(percentage)}%</span>
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={`${Math.round(percentage)}% concluído`}
        style={{
          width: '100%',
          height,
          backgroundColor: 'var(--color-border)',
          borderRadius: 'var(--radius-full)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${percentage}%`,
            background: color,
            borderRadius: 'var(--radius-full)',
            transition: animated ? 'width 0.6s cubic-bezier(0.16, 1, 0.3, 1)' : 'none',
          }}
        />
      </div>
    </div>
  );
}
