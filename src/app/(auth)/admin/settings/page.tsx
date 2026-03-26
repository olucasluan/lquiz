"use client";

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

const EXAMPLE_PAYLOAD = `{
  "event": "lead_captured",
  "quiz_id": "uuid-...",
  "lead": {
    "name": "João", 
    "email": "joao@exemplo.com", 
    "phone": "1199999999",
    "utm_source": "ig_ads"
  },
  "answers": [
    { "question": "Qual sua meta principal?", "answer": "Escalar Vendas", "score": 15 }
  ],
  "outcome": {
    "id": "uuid-...",
    "title": "Perfil Escalador Estratégico",
    "total_score": 15
  }
}`;

export default function SettingsPage() {
  const [webhookUrl, setWebhookUrl] = useState('');

  return (
    <DashboardLayout>
      <div className="animate-fade-in" style={{ marginBottom: 'var(--space-10)' }}>
        <h1 style={{ fontSize: 'var(--text-4xl)', fontWeight: 800, color: 'var(--color-primary)' }}>Integrações &amp; Automação</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xl)' }}>Conecte seu LQuiz com CRMs (ActiveCampaign, Hubspot) ou n8n / Zapier.</p>
      </div>

      <div className="animate-slide-up" style={{ maxWidth: '850px' }}>
        <Card elevation="md" style={{ padding: 'var(--space-10)' }}>
          <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 800, marginBottom: 'var(--space-3)' }}>Webhook Principal (Global)</h3>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--space-8)', fontSize: 'var(--text-base)', lineHeight: 'var(--leading-relaxed)' }}>
            Sempre que um novo lead for classificado ou um quiz for finalizado, a Edge Function proxy fará um payload POST assíncrono para esta URL.
          </p>

          <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'flex-end' }}>
            <Input
              label="URL do Webhook"
              type="url"
              value={webhookUrl}
              onChange={(e) => setWebhookUrl(e.target.value)}
              placeholder="https://sua-url-do-n8n-ou-zapier.com/webhook/receive"
              hint="Aceita qualquer endpoint que receba POST requests (n8n, Zapier, Make, etc.)"
            />
            <Button size="lg" style={{ height: '3.3rem', padding: '0 var(--space-10)', whiteSpace: 'nowrap' }}>
              Salvar
            </Button>
          </div>

          <div style={{
            marginTop: 'var(--space-10)',
            padding: 'var(--space-6)',
            background: 'var(--color-surface)',
            borderRadius: 'var(--radius-md)',
            fontSize: 'var(--text-sm)',
            fontFamily: 'monospace',
            color: 'var(--color-text-muted)',
            border: '1px solid var(--color-border)',
          }}>
            <strong style={{ color: 'var(--color-text-main)' }}>Payload de Exemplo (JSON):</strong>
            <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', color: 'var(--color-primary)', marginTop: 'var(--space-4)' }}>
              {EXAMPLE_PAYLOAD}
            </pre>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
