"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Dashboard', icon: '📊' },
  { href: '/builder', label: 'Quiz Builder', icon: '🛠️' },
  { href: '/admin', label: 'Meus Quizzes', icon: '📋' },
  { href: '/admin/ab-testing', label: 'Testes A/B', icon: '🧪' },
  { href: '/admin/settings', label: 'Integrações', icon: '⚙️' },
];

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--color-surface)' }}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'var(--color-overlay)',
            zIndex: 'var(--z-sidebar)' as unknown as number,
            backdropFilter: 'blur(2px)',
          }}
          className="animate-fade-in"
        />
      )}

      {/* Sidebar */}
      <aside
        className="animate-fade-in"
        style={{
          width: 'var(--sidebar-width)',
          backgroundColor: 'var(--color-surface-elevated)',
          borderRight: '1px solid var(--color-border)',
          padding: 'var(--space-8) var(--space-6)',
          display: 'flex',
          flexDirection: 'column',
          position: 'fixed',
          top: 0,
          bottom: 0,
          left: sidebarOpen ? 0 : undefined,
          zIndex: 'calc(var(--z-sidebar) + 1)' as unknown as number,
          transition: 'transform var(--transition-spring)',
        }}
        data-sidebar
      >
        <div style={{
          paddingBottom: 'var(--space-8)',
          borderBottom: '1px solid var(--color-border)',
          marginBottom: 'var(--space-8)',
        }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <h2 style={{
              fontWeight: 800,
              fontSize: 'var(--text-2xl)',
              background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              LQuiz Hub
            </h2>
          </Link>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={isActive ? '' : 'hover-lift'}
                style={{
                  padding: 'var(--space-3) var(--space-4)',
                  borderRadius: 'var(--radius-md)',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? 'var(--color-primary)' : 'var(--color-text-muted)',
                  background: isActive ? 'var(--color-primary-light)' : 'transparent',
                  border: isActive ? '1px solid var(--color-primary)' : '1px solid transparent',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-3)',
                  fontSize: 'var(--text-sm)',
                  transition: 'all var(--transition-fast)',
                  textDecoration: 'none',
                }}
              >
                <span style={{ fontSize: 'var(--text-lg)' }}>{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div style={{ marginTop: 'auto', paddingTop: 'var(--space-8)', borderTop: '1px solid var(--color-border)' }}>
          <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-subtle)' }}>
            LQuiz v0.1.0
          </p>
        </div>
      </aside>

      {/* Main Content Area */}
      <div style={{ flex: 1, marginLeft: 'var(--sidebar-width)' }}>
        {/* Mobile header */}
        <header
          data-mobile-header
          style={{
            display: 'none',
            padding: 'var(--space-4) var(--space-6)',
            backgroundColor: 'var(--color-surface-elevated)',
            borderBottom: '1px solid var(--color-border)',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 'var(--z-sticky)' as unknown as number,
          }}
        >
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Abrir menu"
            style={{ fontSize: 'var(--text-xl)', padding: 'var(--space-2)' }}
          >
            ☰
          </button>
          <h2 style={{
            fontWeight: 800,
            fontSize: 'var(--text-lg)',
            background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            LQuiz
          </h2>
          <div style={{ width: 'var(--space-8)' }} />
        </header>

        <main style={{ padding: 'var(--space-8)', overflowY: 'auto' }} className="animate-slide-up">
          {children}
        </main>
      </div>

      {/* Responsive CSS injected via style tag */}
      <style>{`
        @media (max-width: 768px) {
          [data-sidebar] {
            transform: translateX(${sidebarOpen ? '0' : '-100%'});
            box-shadow: ${sidebarOpen ? 'var(--shadow-xl)' : 'none'};
          }
          [data-mobile-header] {
            display: flex !important;
          }
          div[style*="margin-left: var(--sidebar-width)"] {
            margin-left: 0 !important;
          }
        }
      `}</style>
    </div>
  );
}
