# Site Instituto Reconstruir

Site institucional do **Instituto de Desenvolvimento Social Reconstruir**.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Sanity CMS (Fase 2)

## Desenvolvimento

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Estrutura

```
src/
├── app/              # Rotas e páginas
├── components/
│   ├── layout/       # Header, Footer
│   ├── sections/     # Seções da home
│   └── ui/           # Componentes reutilizáveis
└── lib/
    └── site.ts       # Configuração global do site

sanity/schemas/       # Modelos de conteúdo (CMS)
public/               # Logo, favicon, imagens estáticas
```

## Identidade visual

| Token | Cor | Uso |
|-------|-----|-----|
| `brand-orange` | `#F47B20` | Destaques, CTAs, "Reconstruir" |
| `brand-navy` | `#1A2F4A` | Textos, header, footer |
| `brand-cream` | `#F8F6F3` | Fundos suaves |

## Próximas fases

1. Adicionar logo oficial em `public/logo.png`
2. Configurar Sanity (`npm create sanity@latest`)
3. Produzir conteúdo das páginas
4. Formulário de contato e SEO final
5. Deploy na Vercel

## Assets pendentes

- Logo em alta resolução (PNG/SVG)
- Fotos dos projetos
- Textos institucionais (missão, história, equipe)
- Dados de contato reais
