"use client";

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';

interface AIGeneratorModalProps {
  open: boolean;
  onClose: () => void;
  onGenerate: (prompt: string) => void;
}

export function AIGeneratorModal({ open, onClose, onGenerate }: AIGeneratorModalProps) {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    // TO-DO: Substituir por chamada real à Edge Function generate-quiz-ai
    setTimeout(() => {
      onGenerate(prompt);
      setLoading(false);
      setPrompt('');
    }, 2500);
  };

  return (
    <Modal open={open} onClose={onClose} title="✨ Gerador de Funil I.A.">
      <p style={{
        color: 'var(--color-text-muted)',
        marginBottom: 'var(--space-8)',
        fontSize: 'var(--text-base)',
        lineHeight: 'var(--leading-relaxed)',
      }}>
        Descreva o nicho, o seu produto e o perfil de lead desejado. Nossa IA irá estruturar
        instantaneamente de 3 a 5 perguntas qualificadoras e mapear os Outcomes baseados no modelo de Score.
      </p>

      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        rows={5}
        placeholder="Ex: Quero vender uma mentoria de R$5.000 para donos de agência. O quiz deve descobrir qual o principal gargalo deles (vendas, entrega ou financeiro)..."
        style={{
          width: '100%',
          padding: 'var(--space-5)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--color-border)',
          background: 'var(--color-surface)',
          fontSize: 'var(--text-base)',
          fontFamily: 'inherit',
          marginBottom: 'var(--space-8)',
          resize: 'none',
          outline: 'none',
          color: 'inherit',
          transition: 'border-color var(--transition-fast)',
        }}
        onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--color-border-focus)'; }}
        onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--color-border)'; }}
        autoFocus
        disabled={loading}
      />

      <div style={{ display: 'flex', gap: 'var(--space-4)', justifyContent: 'flex-end' }}>
        <Button variant="ghost" onClick={onClose} disabled={loading}>
          Cancelar
        </Button>
        <Button
          onClick={handleGenerate}
          disabled={loading || prompt.trim().length < 10}
          style={{ padding: '0 var(--space-8)' }}
        >
          {loading ? '⏳ Processando I.A...' : '🚀 Gerar Funil'}
        </Button>
      </div>
    </Modal>
  );
}
