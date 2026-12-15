# Projeto 1

Aplicação web em **Next.js 16 (App Router)** com React 19, TypeScript e TailwindCSS 4. Por enquanto o projeto está na fase inicial: a estrutura de pastas está pronta, mas a página inicial ainda é a padrão do `create-next-app`.

## Stack

| Camada | Tecnologia | Status |
| --- | --- | --- |
| Framework | Next.js 16.5 (App Router, Turbopack) | ✅ instalado |
| UI | React 19.3 | ✅ instalado |
| Linguagem | TypeScript 5 | ✅ instalado |
| Estilos | TailwindCSS 4.3 (`@tailwindcss/turbopack`) | ✅ instalado |
| Lint | ESLint 10 + `eslint-config-next` | ✅ instalado |
| Componentes | shadcn/ui | ⏳ planejado |
| Formulários | React Hook Form + Zod | ⏳ planejado |

Recursos do Next.js ligados em `next.config.ts`: `cacheComponents` e `partialPrefetching`.

## Como rodar

Requisito: Node.js 20 ou mais recente.

```bash
npm install
cp .env.example .env.local   # preencha as variáveis necessárias
npm run dev                  # http://localhost:3000
```

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento (porta 3000) |
| `npm run build` | Build de produção |
| `npm run start` | Sobe o build de produção |
| `npm run lint` | Roda o ESLint |
| `npm run type-check` | Gera os tipos de rota (`next typegen`) e roda `tsc --noEmit` |

Depois de uma série de mudanças, rode `npm run type-check && npm run lint`.

## Estrutura

```
app/              Rotas (App Router); agrupar com (grupo)/
  layout.tsx      Layout raiz (fontes Geist)
  page.tsx        Página inicial
  globals.css     Estilos globais / Tailwind
actions/          Server Actions (mutações)
components/       Componentes de feature
components/ui/    Primitivos reutilizáveis (shadcn)
lib/              Helpers, clients e configurações
types/            Tipos globais e schemas Zod
public/           Arquivos estáticos
```

`index.html` e `style.css` na raiz são um protótipo estático à parte e não fazem parte do app Next.js.

## Convenções

- **Server Components por padrão.** Use `'use client'` só quando precisar de hooks, eventos ou APIs do navegador.
- **Mutações via Server Actions** em `actions/`. Nunca acessar o banco direto num Client Component.
- **Sem `any`.** Use `unknown` com type guard.
- **Só Tailwind.** Nada de CSS inline ou styled-components.
- **Nomes:** arquivos em kebab-case, componentes em PascalCase.
- **Variáveis de ambiente:** `NEXT_PUBLIC_*` apenas para valores seguros no client; segredos só em Server Actions ou Route Handlers.
- **Branches:** `feat/`, `fix/`, `chore/` + descrição em kebab-case.
- **Commits:** em inglês, no imperativo (ex.: `add OAuth callback handler`).

Para mais detalhes e armadilhas comuns, veja o `CLAUDE.md`. O `AGENTS.md` traz avisos sobre esta versão do Next.js, que tem mudanças em relação às anteriores: consulte `node_modules/next/dist/docs/` antes de usar APIs novas.
