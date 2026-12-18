<div align="center">

# 🐾 Patinhas Pet Shop

Landing page institucional de um pet shop, com seções de serviços, depoimentos e agendamento direto pelo WhatsApp.

<img src="https://img.shields.io/badge/Next.js%2016-14151f?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
<img src="https://img.shields.io/badge/React%2019-14151f?style=for-the-badge&logo=react&logoColor=60a5fa" alt="React 19" />
<img src="https://img.shields.io/badge/TypeScript-14151f?style=for-the-badge&logo=typescript&logoColor=60a5fa" alt="TypeScript" />
<img src="https://img.shields.io/badge/Tailwind%204-14151f?style=for-the-badge&logo=tailwindcss&logoColor=4fd1c5" alt="Tailwind 4" />

</div>

---

Landing page de um pet shop fictício, o **Patinhas Pet Shop**, feita em **Next.js 16 (App Router)** com React 19, TypeScript e TailwindCSS 4. É um projeto de estudo do curso: uma página única, institucional, que apresenta os serviços da loja e leva o visitante a agendar pelo WhatsApp.

## O que a página tem

Uma única rota (`/`), dividida em seções:

| Seção | Componente | Conteúdo |
| --- | --- | --- |
| Cabeçalho | `site-header.tsx` | Logo, menu com âncoras (Serviços, Sobre, Contato) e botão de WhatsApp, fixo no topo |
| Hero | `hero-section.tsx` | Chamada principal e botão de agendamento |
| Serviços | `services-section.tsx` | Banho & Tosa, Veterinário, Hotelzinho, Rações & Acessórios |
| Sobre | `about-section.tsx` | História da loja e números (anos de experiência, pets atendidos, avaliação) |
| Depoimentos | `testimonials-section.tsx` | Avaliações de clientes |
| Contato | `contact-section.tsx` | Endereço, horário, telefone e botão "Chamar no WhatsApp" |
| Rodapé | `site-footer.tsx` | Links de redes sociais e direitos autorais |

Todos os textos e dados da loja (nome, telefone, endereço, horários, serviços, depoimentos) ficam em um só arquivo: `lib/petshop-content.ts`. Para adaptar a página a outra loja, basta editar esse arquivo. A função `whatsappLink()` monta o link `wa.me` com uma mensagem pronta.

Todos os componentes são **Server Components**: a página não tem estado nem JavaScript de interação no navegador. A navegação entre seções usa âncoras com rolagem suave (`scroll-behavior: smooth`).

> Os dados de contato (telefone, WhatsApp, redes sociais) são fictícios.

## Tecnologias

| Camada | Tecnologia | Status |
| --- | --- | --- |
| Framework | Next.js 16.5 (App Router, Turbopack) | ✅ em uso |
| UI | React 19.3 | ✅ em uso |
| Linguagem | TypeScript 5 | ✅ em uso |
| Estilos | TailwindCSS 4.3 (`@tailwindcss/turbopack`) | ✅ em uso |
| Fontes | Geist e Geist Mono (`next/font/google`) | ✅ em uso |
| Lint | ESLint 10 + `eslint-config-next` | ✅ em uso |
| Componentes | shadcn/ui | ⏳ planejado |
| Formulários | React Hook Form + Zod | ⏳ planejado |

Recursos do Next.js ligados em `next.config.ts`: `cacheComponents` e `partialPrefetching`.

### Identidade visual

As cores da marca são tokens do Tailwind declarados em `app/globals.css` (bloco `@theme`):

| Token | Cor | Uso |
| --- | --- | --- |
| `brand` | `#f97316` (laranja) | Botões e destaques |
| `brand-dark` | `#c2410c` | Logo, hover dos botões |
| `brand-soft` | `#ffedd5` | Fundos suaves |
| `background` | `#fffaf5` | Fundo da página |

## Como rodar

Requisito: Node.js 20 ou mais recente.

```bash
npm install
npm run dev      # http://localhost:3000
```

O projeto ainda não usa variáveis de ambiente (o `.env.example` está vazio). Quando passar a usar, copie `.env.example` para `.env.local` e preencha os valores.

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
app/
  layout.tsx          Layout raiz: fontes, metadados (título e descrição), idioma pt-BR
  page.tsx            Página inicial: monta as seções
  globals.css         Tailwind, cores da marca e estilos globais
components/           Seções da landing page (header, hero, serviços, sobre, depoimentos, contato, footer)
components/ui/        Primitivos reutilizáveis (shadcn), ainda vazio
lib/
  petshop-content.ts  Textos e dados da loja + helper do link de WhatsApp
actions/              Server Actions (mutações), ainda vazio
types/                Tipos globais e schemas Zod, ainda vazio
public/               Arquivos estáticos
```

`index.html` e `style.css` na raiz são um protótipo estático antigo, à parte, e não fazem parte do app Next.js.

As pastas `.claude/` e `.agents/` guardam regras e skills usadas pelo Claude Code neste projeto.

## Próximos passos

- Instalar o shadcn/ui e migrar os botões para os primitivos de `components/ui/`
- Formulário de agendamento com React Hook Form + Zod e uma Server Action
- Trocar os emojis dos serviços por ícones e adicionar fotos (`next/image`)
- Substituir os dados fictícios por dados reais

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
