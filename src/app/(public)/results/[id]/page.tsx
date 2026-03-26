"use client";

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export default function ResultsPage() {
  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'var(--space-8)',
      background: 'var(--color-surface)',
    }}>
      <div style={{ maxWidth: '800px', width: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
        <Card
          elevation="lg"
          className="animate-scale-in"
          style={{
            padding: 'var(--space-16) var(--space-12)',
            textAlign: 'center',
            background: 'var(--color-background)',
            borderTop: '6px solid var(--color-primary)',
          }}
        >
          <h2 className="animate-fade-in" style={{
            fontSize: 'var(--text-base)',
            color: 'var(--color-text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            marginBottom: 'var(--space-6)',
            fontWeight: 700,
          }}>
            Sua Análise está pronta
          </h2>

          <h1 className="animate-slide-up" style={{
            fontSize: 'var(--text-5xl)',
            fontWeight: 800,
            lineHeight: 'var(--leading-tight)',
            marginBottom: 'var(--space-8)',
            background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Perfil: Escalador Estratégico
          </h1>

          <p className="animate-slide-up" style={{
            fontSize: 'var(--text-xl)',
            color: 'var(--color-text-main)',
            lineHeight: 'var(--leading-relaxed)',
            marginBottom: 'var(--space-12)',
            animationDelay: '0.1s',
          }}>
            Baseado nas suas respostas, notamos que você tem total clareza da sua oferta, mas encontra barreiras tecnológicas para escalar suas vendas.
            Você é do tipo que valoriza eficiência extrema e sistemas que vendam no automático.
          </p>

          <div
            className="animate-slide-up hover-lift"
            style={{
              animationDelay: '0.2s',
              padding: 'var(--space-10)',
              background: 'var(--color-surface-elevated)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 800, marginBottom: 'var(--space-4)' }}>
              Sua Próxima Ação Ideal
            </h3>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--space-8)', fontSize: 'var(--text-base)', lineHeight: 'var(--leading-relaxed)' }}>
              Agende uma call de diagnóstico 100% gratuita. Vamos auditar todo seu funil de captação de leads em 30 minutos e propor melhorias usando I.A.
            </p>
            <Button
              size="lg"
              fullWidth
              style={{
                height: '4.5rem',
                fontSize: 'var(--text-xl)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                boxShadow: 'var(--shadow-glow)',
              }}
            >
              Quero Agendar Minha Call Gratuita
            </Button>
            <p style={{ marginTop: 'var(--space-4)', fontSize: 'var(--text-xs)', color: 'var(--color-text-subtle)' }}>
              Sem compromisso de compra.
            </p>
          </div>
        </Card>
      </div>
    </main>
  );
}
