"use client";

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

interface LeadFormProps {
  headline?: string;
  subheadline?: string;
  onSubmit: (data: { name: string; email: string; phone: string }) => void;
  loading?: boolean;
}

export function LeadForm({
  headline = "Falta pouco para seu Resultado!!",
  subheadline = "Preencha seus dados reais para receber sua análise personalizada.",
  onSubmit,
  loading = false,
}: LeadFormProps) {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Nome é obrigatório';
    if (!formData.email.trim()) newErrors.email = 'E-mail é obrigatório';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'E-mail inválido';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) onSubmit(formData);
  };

  return (
    <Card
      elevation="lg"
      className="animate-scale-in"
      style={{
        padding: 'var(--space-12) var(--space-10)',
        maxWidth: 'var(--max-form-width)',
        margin: '0 auto',
        textAlign: 'center',
        background: 'var(--color-surface-elevated)',
      }}
    >
      <h2 style={{
        fontSize: 'var(--text-3xl)',
        fontWeight: 800,
        marginBottom: 'var(--space-4)',
        color: 'var(--color-primary)',
      }}>
        {headline}
      </h2>
      <p style={{
        color: 'var(--color-text-muted)',
        marginBottom: 'var(--space-10)',
        fontSize: 'var(--text-lg)',
      }}>
        {subheadline}
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)', textAlign: 'left' }}>
        <Input
          label="Nome Completo *"
          type="text"
          autoCapitalize="words"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Como prefere ser chamado?"
          error={errors.name}
          disabled={loading}
        />

        <Input
          label="E-mail Principal *"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="seu.melhor@email.com"
          error={errors.email}
          disabled={loading}
        />

        <Input
          label="WhatsApp (Opcional)"
          type="tel"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          placeholder="(11) 90000-0000"
          disabled={loading}
        />

        <Button
          type="submit"
          size="lg"
          fullWidth
          disabled={loading}
          style={{
            marginTop: 'var(--space-6)',
            height: '4rem',
            fontSize: 'var(--text-lg)',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}
        >
          {loading ? 'Enviando...' : 'Liberar Meu Resultado ➔'}
        </Button>

        <span style={{
          fontSize: 'var(--text-xs)',
          color: 'var(--color-text-subtle)',
          textAlign: 'center',
          marginTop: 'var(--space-2)',
        }}>
          🔒 Seus dados estão 100% seguros conosco.
        </span>
      </form>
    </Card>
  );
}
