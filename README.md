# Sibéllÿ Sãlla — Espaço Terapêutico

Landing page da Sibéllÿ Sãlla, terapeuta integrativa e sistêmica (constelação
familiar, Mesa Quântica, IRT e Reiki), atendimento 100% on-line.

Implementado a partir do design em `claude.ai/design` (projeto "Upload de
imagens com efeitos 3D").

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- Deploy: Vercel

## Rodando localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Estrutura

- `src/app/page.tsx` — todas as seções da landing page
- `src/components/` — Nav, Reveal (scroll-in), TiltCard (tilt 3D), FaqAccordion, FixedGlow
- `src/lib/content.ts` — dados de serviços, passos e depoimentos
- `public/images/` — fotos usadas no site
