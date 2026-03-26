"use client";

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';

// TO-DO: Substituir mock pelo fetch da database usando o [slug] real via Supabase
const MOCK_QUIZ = {
  title: "Descubra o formato ideal para seu Lançamento",
  questions: [
    { id: 'q1', text: 'Que tipo de audiência você possui atualmente?', options: ['Fria (Ads Direto)', 'Morna (Instagram orgânico base)', 'Quente (Compradores Antigos)'] },
    { id: 'q2', text: 'Qual a sua principal meta nos próximos 30 dias?', options: ['Capture Massiva de Leads', 'Vendas de Ticket Baixo (Perpétuo)', 'Geração de Agendamentos/Calls'] },
    { id: 'q3', text: 'Qualidade ou Volume?', options: ['Prefiro 100 Leads Altamente Qualificados', 'Prefiro 500 Leads Gerais para Nutrição'] },
  ],
};

export default function QuizPlayerPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const currentQuestion = MOCK_QUIZ.questions[currentIndex];
  const progress = ((currentIndex) / MOCK_QUIZ.questions.length) * 100;
  const isLastQuestion = currentIndex >= MOCK_QUIZ.questions.length - 1;

  const handleAnswer = (opt: string) => {
    const newAnswers = { ...answers, [currentQuestion.id]: opt };
    setAnswers(newAnswers);

    if (!isLastQuestion) {
      setTimeout(() => setCurrentIndex(currentIndex + 1), 350);
    } else {
      // TO-DO: Substituir por chamada à Edge Function process-lead
      setTimeout(() => alert('Enviando dados para process-lead...'), 350);
    }
  };

  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'var(--space-6)',
      background: 'var(--color-surface)',
    }}>
      {/* Progress Bar */}
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 'var(--z-sticky)' as unknown as number }}>
        <ProgressBar value={progress} height="6px" />
      </div>

      <div style={{ width: '100%', maxWidth: 'var(--max-quiz-width)', display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
        {/* Quiz Title */}
        <h2 className="animate-fade-in" style={{
          textAlign: 'center',
          color: 'var(--color-text-muted)',
          fontSize: 'var(--text-sm)',
          fontWeight: 600,
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
        }}>
          {MOCK_QUIZ.title}
        </h2>

        {/* Question Card — key forces animation re-mount */}
        <Card
          className="animate-scale-in"
          elevation="lg"
          key={currentQuestion.id}
          style={{
            padding: 'var(--space-12) var(--space-8)',
            textAlign: 'center',
            background: 'var(--color-surface-elevated)',
          }}
        >
          <p style={{
            fontSize: 'var(--text-xs)',
            color: 'var(--color-text-subtle)',
            marginBottom: 'var(--space-4)',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
          }}>
            Pergunta {currentIndex + 1} de {MOCK_QUIZ.questions.length}
          </p>

          <h1 className="animate-slide-up" style={{
            fontSize: 'var(--text-3xl)',
            fontWeight: 800,
            marginBottom: 'var(--space-12)',
            color: 'var(--color-text-main)',
            lineHeight: 'var(--leading-snug)',
          }}>
            {currentQuestion.text}
          </h1>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {currentQuestion.options.map((opt, i) => {
              const isSelected = answers[currentQuestion.id] === opt;
              const hasAnswer = !!answers[currentQuestion.id];
              return (
                <div key={i} className="animate-slide-up" style={{ animationDelay: `${0.1 * i}s`, animationFillMode: 'both' }}>
                  <Button
                    variant={isSelected ? 'primary' : 'outline'}
                    size="lg"
                    fullWidth
                    onClick={() => handleAnswer(opt)}
                    style={{
                      justifyContent: 'flex-start',
                      paddingLeft: 'var(--space-6)',
                      height: '4.5rem',
                      fontSize: 'var(--text-lg)',
                      textAlign: 'left',
                      whiteSpace: 'normal',
                      lineHeight: 'var(--leading-normal)',
                      opacity: hasAnswer && !isSelected ? 0.5 : 1,
                    }}
                  >
                    {opt}
                  </Button>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Back Button */}
        {currentIndex > 0 && (
          <div className="animate-fade-in" style={{ textAlign: 'center' }}>
            <Button variant="ghost" onClick={() => setCurrentIndex(currentIndex - 1)}>
              ← Voltar à pergunta anterior
            </Button>
          </div>
        )}
      </div>
    </main>
  );
}
