# LQuiz - Ferramenta de Quiz (Planejamento Completo)

## Fase 0 — Pesquisa & Planejamento
- [x] Pesquisar ferramentas de referência (LeadQuizzes, Typeform, Interact, etc.)
- [x] Mapear funcionalidades essenciais de quiz funnels
- [x] Explorar estrutura do workspace e AIOX-core
- [x] Verificar projetos Supabase e organizações existentes
- [/] Criar plano de implementação completo
- [x] Revisar com o usuário e obter aprovação

## Fase 1 — Skill & Infraestrutura
- [/] Criar Skill `lquiz-builder` no Antigravity
- [x] Criar projeto Supabase dedicado "LQuiz" (Usando projeto existente emwjnpddmjxlodmhmizj)
- [x] Criar projeto Next.js (App Router + TypeScript)
- [/] Configurar design system (Stitch)
- [ ] Configurar CI/CD (GitHub + Vercel)

## Fase 2 — Backend (Supabase)
- [x] Schema de banco de dados (quizzes, perguntas, lógica, leads, analytics)
- [x] Row Level Security (RLS)
- [x] Edge Functions (scoring, webhook de leads, gerador AI de quizzes)
- [x] Realtime para analytics ao vivo
- [x] Storage para mídia das perguntas

## Fase 3 — Frontend (Next.js)
- [x] Quiz Builder (drag-and-drop, lógica condicional, scoring)
- [x] Player de Quiz (responsivo, animado, mobile-first)
- [x] Página de Resultados personalizável
- [x] Capture de Leads (formulário integrado)
- [x] Dashboard de Analytics (tempo real)
- [x] Painel Admin (CRUD de quizzes, templates)

## Fase 4 — Funcionalidades Avançadas
- [x] Gerador de quiz por IA
- [x] A/B Testing
- [x] Embed/Popup/Fullpage (modos de deploy)
- [x] Webhooks e integrações (email, CRM)
- [x] White-label / customização de marca

## Fase 5 — Verificação & Deploy
- [ ] Testes unitários e de integração
- [ ] Testes de browser (fluxo completo)
- [ ] Deploy em Vercel
- [ ] Documentação e walkthrough final
