# LQuiz — Ferramenta de Quiz para Geração de Leads

Ferramenta interna de quiz funnels inspirada no LeadQuizzes/Typeform/Interact, sem limitações de uso e sem custo mensal de SaaS. Permite criar quizzes interativos para captura de leads, segmentação e recomendação de produtos/serviços, com analytics em tempo real.

---


## Arquitetura Geral

```mermaid
graph TB
    subgraph Frontend["Frontend (Next.js 15 + Vercel)"]
        QB[Quiz Builder<br/>Drag & Drop]
        QP[Quiz Player<br/>Mobile-First]
        DA[Dashboard Analytics<br/>Realtime]
        AP[Admin Panel<br/>CRUD]
    end

    subgraph Backend["Backend (Supabase)"]
        DB[(PostgreSQL)]
        AUTH[Auth]
        RT[Realtime]
        EF[Edge Functions]
        ST[Storage]
    end

    subgraph Integracoes["Integrações"]
        WH[Webhooks]
        EMAIL[Email/CRM]
        AI[Gerador IA]
        EMBED[Embed/Popup]
    end

    QB --> DB
    QP --> DB
    QP --> RT
    DA --> RT
    DA --> DB
    AP --> DB
    AP --> AUTH
    EF --> AI
    EF --> WH
    EF --> EMAIL
    QP --> EF
    QB --> ST
```

---

## Proposed Changes

### Fase 1 — Skills Antigravity & Infraestrutura

Criar uma skill dedicada para o Antigravity que sirva como referência durante todo o desenvolvimento, contendo as instruções de padrões, stack e decisões de arquitetura.

#### [NEW] SKILL.md — Skill `lquiz-builder`

Caminho: `.antigravity/skills/lquiz-builder/SKILL.md`

Conteúdo:
- Stack (Next.js 15, Supabase, TypeScript, Vanilla CSS)
- Padrões de componentes e naming
- Estrutura de pastas do projeto
- Comandos de dev/build/test
- Regras de design (mobile-first, premium, animações)
- Referência ao design system
- Padrões de integração Supabase (RLS, Realtime, Edge Functions)

#### [NEW] Projeto Next.js 15

```
npx -y create-next-app@latest ./ --typescript --app --src-dir --eslint --no-tailwind --import-alias "@/*"
```

Estrutura de pastas:
```
src/
├── app/                    # App Router pages
│   ├── (auth)/             # Rotas autenticadas
│   │   ├── dashboard/      # Dashboard de analytics
│   │   ├── builder/        # Quiz builder
│   │   └── admin/          # Admin panel
│   ├── (public)/           # Rotas públicas
│   │   ├── quiz/[slug]/    # Player do quiz
│   │   └── results/[id]/   # Página de resultados
│   ├── api/                # API routes
│   ├── layout.tsx
│   └── page.tsx            # Landing page
├── components/
│   ├── builder/            # Componentes do quiz builder
│   ├── player/             # Componentes do quiz player
│   ├── dashboard/          # Componentes do dashboard
│   ├── ui/                 # Componentes genéricos (Button, Input, Modal...)
│   └── shared/             # Layouts, headers, etc.
├── hooks/                  # Custom hooks
├── lib/                    # Utilitários, supabase client, helpers
├── services/               # Camada de serviço (API calls)
├── stores/                 # Estado global (Zustand)
├── types/                  # TypeScript types/interfaces
└── styles/                 # CSS global e design tokens
    ├── globals.css
    ├── design-tokens.css
    └── animations.css
```

---

### Fase 2 — Backend (Supabase)

#### [NEW] Schema de Banco de Dados

**Tabelas principais:**

| Tabela | Descrição |
|--------|-----------|
| `quizzes` | Quiz principal (título, slug, config, status, tema) |
| `quiz_pages` | Páginas/slides do quiz (ordem, tipo, config) |
| `quiz_questions` | Perguntas de cada página (tipo, texto, mídia, obrigatória) |
| `quiz_options` | Opções de resposta (texto, imagem, valor, score, próxima página) |
| `quiz_outcomes` | Resultados/outcomes possíveis (título, descrição, faixas de score) |
| `quiz_logic_rules` | Regras de lógica condicional (branching) |
| `quiz_lead_forms` | Configuração dos formulários de captura |
| `leads` | Leads capturados (nome, email, tel, UTM, quiz_id) |
| `quiz_responses` | Respostas individuais de cada lead |
| `quiz_response_answers` | Respostas por pergunta (opção escolhida, valor) |
| `quiz_analytics_events` | Eventos de analytics (início, abandono, conclusão, tempo) |
| `quiz_ab_tests` | Configuração de testes A/B |
| `quiz_templates` | Templates de quiz reutilizáveis |
| `profiles` | Perfis de usuários admin |

**Migrations SQL:**
- `001_create_profiles.sql`
- `002_create_quizzes.sql`
- `003_create_questions_options.sql`
- `004_create_outcomes_logic.sql`
- `005_create_leads_responses.sql`
- `006_create_analytics_events.sql`
- `007_create_ab_tests.sql`
- `008_create_templates.sql`
- `009_enable_rls_policies.sql`
- `010_create_realtime_subscriptions.sql`

#### [NEW] Edge Functions

| Função | Descrição |
|--------|-----------|
| `score-quiz` | Calcula score final e determina outcome |
| `process-lead` | Valida e salva lead, dispara webhook |
| `generate-quiz-ai` | Gera quiz completo usando IA (Gemini/OpenAI) |
| `send-webhook` | Dispara webhooks para integrações externas |
| `analytics-aggregate` | Agrega dados de analytics para dashboard |

---

### Fase 3 — Frontend

#### Quiz Builder (Drag & Drop)
- Canvas visual com preview em tempo real
- Sidebar com componentes arrastáveis (perguntas, páginas, formulários)
- Editor de propriedades por elemento
- Editor de lógica condicional (visual, tipo flowchart)
- Preview mobile/desktop toggle
- Suporte a tipos de pergunta: múltipla escolha, seleção de imagens, slider, texto livre, opção única, escala de rating

#### Quiz Player (Mobile-First)
- Layout fullscreen responsivo
- Animações de transição entre perguntas (slide, fade, scale)
- Barra de progresso animada
- Suporte a imagens, vídeos e GIFs nas perguntas
- Timer opcional por pergunta
- Modo dark/light automático

#### Página de Resultados
- Layout personalizável por outcome
- Exibição dinâmica de score/categoria
- Call-to-action customizável (botão, link, redirect)
- Compartilhamento em redes sociais
- Formulário de captura de lead (antes ou depois dos resultados)

#### Dashboard de Analytics
- Métricas em tempo real (Supabase Realtime)
- Taxa de conversão, taxa de conclusão, drop-off por pergunta
- Distribuição de respostas por pergunta
- Leads por período, UTM tracking
- Gráficos interativos (charts)
- Export CSV/PDF

#### Admin Panel
- CRUD completo de quizzes
- Gerenciamento de templates
- Configuração de integrações (webhooks, email)
- Gestão de leads
- Configuração de A/B tests
- Personalização visual (cores, fontes, imagens)

---

### Fase 4 — Funcionalidades Avançadas

#### Modos de Deploy do Quiz
- **Embed**: `<iframe>` ou Web Component embedável em qualquer site
- **Popup**: Trigger por botão, exit-intent, ou timer
- **Fullpage**: URL dedicada `/quiz/[slug]`

#### Gerador IA de Quizzes
- Input: nicho, objetivo, número de perguntas, tom de voz
- Output: quiz completo pronto para editar
- Usa Edge Function com Gemini/OpenAI

#### A/B Testing
- Variantes de quiz com split de tráfego
- Métricas comparativas por variante
- Declaração de vencedor automática

#### Integrações
- Webhooks configuráveis (URL + payload customizado)
- Tags UTM tracking automático
- Export de leads via API

---

### Fase 5 — Design System (Stitch)

Usar o Stitch MCP para criar o design system do projeto com:
- **Paleta de cores**: Tema vibrante com gradientes, modo dark/light
- **Tipografia**: Inter (UI) + fonte display premium
- **Formas**: Bordas arredondadas modernas (12-16px)
- **Micro-animações**: Transições suaves, hover effects, loading states

---

## Verification Plan

### Testes Automatizados

1. **Lint & Typecheck**:
   ```bash
   npm run lint
   npm run typecheck
   ```

2. **Testes unitários** (Vitest):
   ```bash
   npm test
   ```
   - Lógica de scoring
   - Lógica condicional (branching)
   - Validação de formulários
   - Helpers/utilitários

3. **Build de produção**:
   ```bash
   npm run build
   ```

### Testes de Browser (Antigravity browser_subagent)

- Fluxo completo: criar quiz → publicar → responder → ver resultado → ver lead no dashboard
- Teste de responsividade (mobile/desktop)
- Teste de embed mode
- Teste do quiz player com animações

### Verificação Manual (pelo usuário)

1. Acessar o dashboard e criar um quiz do zero usando o builder
2. Publicar o quiz e acessar via URL pública
3. Responder o quiz e verificar se o resultado está correto
4. Verificar se o lead aparece no dashboard com analytics
5. Testar o modo embed em uma página HTML simples
6. Testar no celular para verificar responsividade

---

## Cronograma Sugerido

| Fase | Descrição | Estimativa |
|------|-----------|------------|
| 1 | Skill + Infraestrutura | 1 sessão |
| 2 | Backend completo | 2-3 sessões |
| 3 | Frontend (builder + player + dashboard) | 4-6 sessões |
| 4 | Funcionalidades avançadas | 2-3 sessões |
| 5 | Design system + polish | 1-2 sessões |
| 6 | Testes + deploy | 1 sessão |

**Total estimado: 11-16 sessões de desenvolvimento**
