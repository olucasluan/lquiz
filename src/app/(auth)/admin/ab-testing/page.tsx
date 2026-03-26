"use client";

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

const MOCK_AB_TEST = {
  name: 'Quiz de Lançamentos (Headline Test)',
  status: 'running' as const,
  split: '50% / 50%',
  variants: [
    {
      label: 'Variante A (Original)',
      headline: '"Descubra o formato exato para seu Lançamento Digital render muito mais."',
      views: 1240,
      leads: 353,
      rate: 28.5,
      isWinner: false,
    },
    {
      label: 'Variante B (Escassez/Dor)',
      headline: '"Se você não descobrir este obstáculo no seu Fluxo, perderá 60% do seu Lançamento."',
      views: 1190,
      leads: 520,
      rate: 43.7,
      isWinner: true,
    },
  ],
};

export default function ABTestingPage() {
  return (
    <DashboardLayout>
      <div className="animate-fade-in" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-10)', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
        <div>
          <h1 style={{ fontSize: 'var(--text-4xl)', fontWeight: 800, color: 'var(--color-primary)' }}>Testes A/B (Splits)</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xl)', marginTop: 'var(--space-2)' }}>Otimize a conversão medindo ganchos de atração diferentes entre os Leads.</p>
        </div>
        <Button size="lg" style={{ boxShadow: 'var(--shadow-md)' }}>+ Nova Experiência A/B</Button>
      </div>

      <div className="animate-slide-up" style={{ maxWidth: 'var(--max-content-width)' }}>
        <Card elevation="md" style={{ padding: 'var(--space-10)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-8)', borderBottom: '1px solid var(--color-border)', paddingBottom: 'var(--space-4)', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
            <div>
              <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 800 }}>{MOCK_AB_TEST.name}</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)', marginTop: 'var(--space-1)' }}>
                Status: <Badge variant="success" dot>{MOCK_AB_TEST.status === 'running' ? 'Em andamento' : 'Pausado'} ({MOCK_AB_TEST.split})</Badge>
              </p>
            </div>
            <Button variant="ghost" size="sm" style={{ color: 'var(--color-error)' }}>Suspender Teste</Button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-8)' }}>
            {MOCK_AB_TEST.variants.map((v, i) => (
              <div
                key={i}
                className={v.isWinner ? 'hover-lift' : ''}
                style={{
                  border: v.isWinner ? '2px solid var(--color-secondary)' : '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: 'var(--space-8)',
                  background: v.isWinner ? 'var(--color-surface-elevated)' : 'var(--color-surface)',
                  position: 'relative',
                  boxShadow: v.isWinner ? 'var(--shadow-md)' : 'none',
                }}
              >
                {v.isWinner && (
                  <Badge
                    variant="secondary"
                    size="md"
                    style={{ position: 'absolute', top: '-12px', right: 'var(--space-6)', boxShadow: 'var(--shadow-sm)' }}
                  >
                    ⭐ VENCEDOR PARCIAL
                  </Badge>
                )}

                <h4 style={{ fontWeight: 800, marginBottom: 'var(--space-4)', color: v.isWinner ? 'var(--color-secondary)' : 'var(--color-text-main)', fontSize: 'var(--text-lg)' }}>{v.label}</h4>

                <Card elevation="none" style={{ background: 'var(--color-background)', marginBottom: 'var(--space-6)', padding: 'var(--space-6)' }}>
                  <p style={{ fontSize: 'var(--text-base)', fontStyle: 'italic', color: v.isWinner ? 'var(--color-text-main)' : 'var(--color-text-muted)', fontWeight: v.isWinner ? 500 : 400 }}>{v.headline}</p>
                </Card>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                  {[
                    { label: 'Visualizações:', value: v.views.toLocaleString('pt-BR') },
                    { label: 'Leads Cadastrados:', value: v.leads.toLocaleString('pt-BR') },
                  ].map((item, j) => (
                    <div key={j} style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>{item.label}</span>
                      <span style={{ fontSize: 'var(--text-base)', fontWeight: 700 }}>{item.value}</span>
                    </div>
                  ))}
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-3)', marginTop: 'var(--space-2)' }}>
                    <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Convert Rate:</span>
                    <span style={{ fontSize: v.isWinner ? 'var(--text-xl)' : 'var(--text-lg)', fontWeight: 800, color: v.isWinner ? 'var(--color-secondary)' : 'var(--color-primary)' }}>{v.rate}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
