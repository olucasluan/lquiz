import Link from "next/link";

export default function Home() {
  return (
    <main
      className="animate-fade-in"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(to bottom right, var(--color-background), var(--color-surface))',
        padding: 'var(--space-8)',
        textAlign: 'center',
      }}
    >
      <div
        className="animate-scale-in"
        style={{
          background: 'var(--color-surface-elevated)',
          padding: 'var(--space-12)',
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-lg)',
          border: '1px solid var(--color-border)',
          maxWidth: '800px',
          width: '100%',
        }}
      >
        <h1
          className="animate-slide-up"
          style={{
            fontSize: 'var(--text-5xl)',
            fontWeight: 800,
            marginBottom: 'var(--space-4)',
            background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          LQuiz
        </h1>
        <p
          className="animate-slide-up"
          style={{
            fontSize: 'var(--text-xl)',
            color: 'var(--color-text-muted)',
            marginBottom: 'var(--space-10)',
            animationDelay: '0.1s',
            lineHeight: 'var(--leading-relaxed)',
          }}
        >
          A plataforma premium para criação de Quizzes de alta conversão.
          Melhor que Inlead. Desenvolvida para captação máxima de leads.
        </p>

        <div
          className="animate-slide-up"
          style={{
            display: 'flex',
            gap: 'var(--space-4)',
            justifyContent: 'center',
            flexWrap: 'wrap',
            animationDelay: '0.2s',
          }}
        >
          <Link
            href="/dashboard"
            className="hover-lift active-press"
            style={{
              background: 'var(--color-primary)',
              color: 'var(--color-text-inverse)',
              padding: 'var(--space-3) var(--space-8)',
              borderRadius: 'var(--radius-full)',
              fontWeight: 600,
              fontSize: 'var(--text-lg)',
              boxShadow: 'var(--shadow-md)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'var(--space-2)',
            }}
          >
            📊 Acessar Dashboard
          </Link>
          <Link
            href="/builder"
            className="hover-lift active-press"
            style={{
              background: 'transparent',
              color: 'var(--color-primary)',
              border: '2px solid var(--color-primary)',
              padding: 'var(--space-3) var(--space-8)',
              borderRadius: 'var(--radius-full)',
              fontWeight: 600,
              fontSize: 'var(--text-lg)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'var(--space-2)',
            }}
          >
            🛠️ Criar Quiz IA
          </Link>
        </div>
      </div>
    </main>
  );
}
