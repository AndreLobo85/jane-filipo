# Jane Felipo

Plataforma global de Jane Felipo: **beauty studio**, **consultoria executiva**, **formação certificada** e **comunidade internacional** — numa experiência editorial, premium e responsiva.

> Site reconstruído a partir do conceito original em `jane-felipo.replit.app`, com design system "navy + gold" e copy em PT-PT.

## Stack

- **Next.js 16** · App Router · TypeScript · Turbopack
- **Tailwind CSS v4** com design tokens próprios
- **React 19** · fontes Cormorant Garamond + Inter via `next/font`
- Pré-renderização estática (SSG) de todas as rotas

## Estrutura

```
src/
  app/                # Rotas (App Router)
    page.tsx          # Home
    sobre/            # Trajectória, missão, valores, timeline
    beleza/           # Beauty studio · procedimentos premium
    consultoria/      # Mentorias e consultoria de expansão
    formacao/         # Cursos certificados e bolsas
    comunidade/       # Memberships e eventos
    contacto/         # Formulário e canais directos
    sitemap.ts        # Sitemap dinâmico
    robots.ts         # robots.txt
  components/         # Header, Footer, Section, ContactForm
  lib/content.ts      # Copy editorial central (uma fonte de verdade)
```

## Desenvolvimento

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # produção
npm run lint
```

## Deploy

Optimizado para Vercel (zero-config). Cada push na `main` faz deploy automático após o projeto estar ligado a Vercel.

```bash
vercel link
vercel --prod
```

## Próximos passos sugeridos

- Substituir o placeholder do retrato no hero por foto editorial real.
- Ligar o formulário a um endpoint serverless (`/api/contact`) com Resend/Postmark.
- Adicionar variantes em PT-BR, EN e ES via i18n routing.
- Página individual por procedimento e por curso (rotas dinâmicas).
