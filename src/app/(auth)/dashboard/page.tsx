"use client";

import React from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

const MOCK_METRICS = [
  { label: 'Leads Capturados', value: '248', change: '↑ +12% essa semana', type: 'positive' as const },
  { label: 'Taxa de Conversão', value: '42.5%', change: 'Excelente', type: 'positive' as const },
  { label: 'Quizzes Ativos', value: '3', change: '1 Rascunho', type: 'neutral' as const },
];

const MOCK_LEADS = [
  { name: 'João Silva', email: 'joao.silva@exemplo.com', source: 'Instagram Ads', date: 'Há 5 min' },
  { name: 'Maria Fernanda', email: 'mariafe@exemplo.com', source: 'Orgânico', date: 'Há 12 min' },
  { name: 'Carlos Andrade', email: 'carlos.a@exemplo.com', source: 'Email Mkt', date: 'Há 1 hora' },
  { name: 'Fernanda Leão', email: 'fernanda.l@exemplo.com', source: 'Blog Post', date: 'Há 2 horas' },
];

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="animate-fade-in" style={{ marginBottom: 'var(--space-8)' }}>
        <h1 style={{ fontSize: 'var(--text-4xl)', fontWeight: 800, color: 'var(--color-primary)' }}>Dashboard</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xl)' }}>Acompanhe as métricas globais dos seus Quizzes em tempo real.</p>
      </div>

      {/* Metrics Grid */}
      <div className="animate-slide-up" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--space-6)', marginBottom: 'var(--space-12)' }}>
        {MOCK_METRICS.map((m, i) => (
          <Card key={i}>
            <h3 style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--space-2)' }}>{m.label}</h3>
            <p style={{ fontSize: 'var(--text-4xl)', fontWeight: 800, color: 'var(--color-text-main)' }}>{m.value}</p>
            <span style={{ color: m.type === 'positive' ? 'var(--color-success)' : 'var(--color-text-muted)', fontSize: 'var(--text-sm)', fontWeight: 600 }}>{m.change}</span>
          </Card>
        ))}
      </div>

      {/* Leads Table */}
      <h2 className="animate-fade-in" style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, marginBottom: 'var(--space-6)' }}>Leads em Tempo Real</h2>
      <Card className="animate-slide-up" noPadding style={{ overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}>
              <th style={{ padding: 'var(--space-5) var(--space-6)', fontWeight: 600, color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>Nome do Lead</th>
              <th style={{ padding: 'var(--space-5) var(--space-6)', fontWeight: 600, color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>Contato (E-mail)</th>
              <th style={{ padding: 'var(--space-5) var(--space-6)', fontWeight: 600, color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>Tag de Origem</th>
              <th style={{ padding: 'var(--space-5) var(--space-6)', fontWeight: 600, color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>Horário</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_LEADS.map((l, i) => (
              <tr key={i} style={{ borderBottom: i === MOCK_LEADS.length - 1 ? 'none' : '1px solid var(--color-border)' }}>
                <td style={{ padding: 'var(--space-5) var(--space-6)', fontWeight: 600 }}>{l.name}</td>
                <td style={{ padding: 'var(--space-5) var(--space-6)', color: 'var(--color-text-muted)' }}>{l.email}</td>
                <td style={{ padding: 'var(--space-5) var(--space-6)' }}><Badge>{l.source}</Badge></td>
                <td style={{ padding: 'var(--space-5) var(--space-6)', color: 'var(--color-text-muted)' }}>{l.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </DashboardLayout>
  );
}
