"use client";

import React from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

const MOCK_QUIZZES = [
  { title: 'Qual o formato ideal do seu Lançamento?', status: 'published' as const, leads: 420, date: 'Atualizado Hoje' },
  { title: 'Descubra a sua Escala de Retenção', status: 'published' as const, leads: 115, date: 'Atualizado há 3 dias' },
  { title: 'Calculadora de ROI de Vendas', status: 'draft' as const, leads: 0, date: 'Criado Ontem' },
];

export default function AdminPage() {
  return (
    <DashboardLayout>
      <div className="animate-fade-in" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-10)', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
        <div>
          <h1 style={{ fontSize: 'var(--text-4xl)', fontWeight: 800, color: 'var(--color-primary)' }}>Meus Quizzes</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xl)' }}>Gerencie seus funis de marketing e acesse os links de publicação.</p>
        </div>
        <Link href="/builder">
          <Button size="lg" style={{ boxShadow: 'var(--shadow-md)' }}>+ Novo Quiz Funnel</Button>
        </Link>
      </div>

      <div className="animate-slide-up" style={{ display: 'grid', gap: 'var(--space-6)' }}>
        {MOCK_QUIZZES.map((q, i) => (
          <Card key={i} elevation="md" className="hover-lift" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 'var(--space-6) var(--space-8)', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-2)' }}>
                <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 700 }}>{q.title}</h3>
                <Badge
                  variant={q.status === 'published' ? 'success' : 'default'}
                  size="sm"
                  dot
                >
                  {q.status === 'published' ? 'Publicado' : 'Rascunho'}
                </Badge>
              </div>
              <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
                <strong style={{ color: 'var(--color-text-main)' }}>{q.leads}</strong> leads gerados • {q.date}
              </p>
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
              <Button variant="outline" size="md">✏️ Editar</Button>
              <Button variant="ghost" size="md" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>📊 Analytics</Button>
            </div>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}
