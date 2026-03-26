"use client";

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { useBuilderStore } from '@/stores/useBuilderStore';
import { AIGeneratorModal } from '@/components/builder/AIGeneratorModal';

export default function BuilderPage() {
  const { pages, questions, activePageId, activeQuestionId, addPage, setActivePage, addQuestion, removeQuestion, setActiveQuestion, removePage } = useBuilderStore();
  const [showAIModal, setShowAIModal] = useState(false);

  const activePageQuestions = questions.filter((q) => q.page_id === activePageId);

  return (
    <DashboardLayout>
      <div className="animate-fade-in" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-8)', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
        <div>
          <h1 style={{ fontSize: 'var(--text-4xl)', fontWeight: 800, color: 'var(--color-primary)' }}>Quiz Builder</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xl)' }}>Construa seu fluxo de perguntas e configure a captura de leads.</p>
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
          <Button variant="outline" onClick={() => setShowAIModal(true)}>✨ Gerar com IA</Button>
          <Button onClick={() => addPage('Nova Página')} size="lg">+ Adicionar Página</Button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 'var(--space-8)', minHeight: 'calc(100vh - 220px)' }}>
        {/* Canvas Area */}
        <div style={{ flex: 2, background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-8)', border: '2px dashed var(--color-border)', overflowY: 'auto' }}>
          {pages.length === 0 ? (
            <div className="animate-scale-in" style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginTop: 'var(--space-20)' }}>
              <div style={{ fontSize: '3rem', marginBottom: 'var(--space-4)' }}>📋</div>
              <h3 style={{ fontSize: 'var(--text-2xl)', marginBottom: 'var(--space-2)' }}>O Canvas está vazio</h3>
              <p style={{ marginBottom: 'var(--space-6)' }}>Clique em &quot;+ Adicionar Página&quot; para começar ou use a IA para gerar automaticamente.</p>
              <Button variant="secondary" onClick={() => setShowAIModal(true)}>✨ Gerar Quiz com IA</Button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
              {pages.map((p, idx) => (
                <Card
                  key={p.id}
                  interactive
                  onClick={() => setActivePage(p.id)}
                  className="animate-slide-up"
                  style={{
                    border: activePageId === p.id ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                    background: activePageId === p.id ? 'var(--color-primary-light)' : 'var(--color-background)',
                    transition: 'all var(--transition-base)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                      <Badge variant="primary" size="md">{idx + 1}</Badge>
                      <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 600 }}>{p.title}</h3>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                      <Badge variant="default" size="sm">{questions.filter((q) => q.page_id === p.id).length} perguntas</Badge>
                      <button
                        onClick={(e) => { e.stopPropagation(); removePage(p.id); }}
                        title="Remover página"
                        style={{ color: 'var(--color-text-subtle)', fontSize: 'var(--text-lg)', padding: 'var(--space-1)' }}
                      >
                        ×
                      </button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Settings Sidebar */}
        <div className="animate-slide-up" style={{ flex: 1, backgroundColor: 'var(--color-background)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-8)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-lg)', minWidth: '300px' }}>
          <h3 style={{ marginBottom: 'var(--space-6)', fontSize: 'var(--text-xl)', borderBottom: '1px solid var(--color-border)', paddingBottom: 'var(--space-3)', fontWeight: 700 }}>
            Propriedades
          </h3>
          {!activePageId ? (
            <div style={{ background: 'var(--color-surface)', padding: 'var(--space-6)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
              <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>Selecione uma página no canvas para editar suas configurações.</p>
            </div>
          ) : (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
              {/* Questions list */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
                  <h4 style={{ fontWeight: 600, fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Perguntas</h4>
                  <Button variant="ghost" size="sm" onClick={() => addQuestion(activePageId, 'Nova Pergunta', 'single_choice')}>+ Adicionar</Button>
                </div>
                {activePageQuestions.length === 0 ? (
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-subtle)', textAlign: 'center', padding: 'var(--space-4)' }}>Nenhuma pergunta adicionada</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                    {activePageQuestions.map((q, i) => (
                      <div
                        key={q.id}
                        onClick={() => setActiveQuestion(q.id)}
                        style={{
                          padding: 'var(--space-3) var(--space-4)',
                          borderRadius: 'var(--radius-sm)',
                          border: activeQuestionId === q.id ? '1px solid var(--color-primary)' : '1px solid var(--color-border)',
                          background: activeQuestionId === q.id ? 'var(--color-primary-light)' : 'var(--color-surface)',
                          cursor: 'pointer',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          fontSize: 'var(--text-sm)',
                          transition: 'all var(--transition-fast)',
                        }}
                      >
                        <span style={{ fontWeight: 500 }}>{i + 1}. {q.text}</span>
                        <button
                          onClick={(e) => { e.stopPropagation(); removeQuestion(q.id); }}
                          style={{ color: 'var(--color-text-subtle)', fontSize: 'var(--text-sm)' }}
                        >×</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-6)' }}>
                <Button variant="outline" fullWidth>Adicionar Regra de Lógica</Button>
              </div>
            </div>
          )}
        </div>
      </div>

      <AIGeneratorModal
        open={showAIModal}
        onClose={() => setShowAIModal(false)}
        onGenerate={(prompt) => {
          console.log('AI prompt:', prompt);
          setShowAIModal(false);
        }}
      />
    </DashboardLayout>
  );
}
