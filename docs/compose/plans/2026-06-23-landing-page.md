# Landing Page Instagram → WhatsApp Extractor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use compose:subagent (recommended) or compose:execute to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Criar uma landing page moderna com React/Next.js para gerar leads do Instagram → WhatsApp Extractor, com estilo dark mode tech e captura híbrida.

**Architecture:** SPA estática com Next.js (SSG), componentizada com React, estilizada com Tailwind CSS. Deploy via Vercel.

**Tech Stack:** React 18, Next.js 14 (App Router), Tailwind CSS 3, TypeScript

## Global Constraints
- Idioma: Português (BR)
- Paleta: Fundo `#0a0a0a`, acento `#00ff88`, texto `#ffffff`/`#a0a0a0`
- Mobile-first, breakpoints: sm(640), md(768), lg(1024), xl(1280)
- Fonte: Inter (Google Fonts)
- Deploy: Vercel

---

### Task 1: Scaffold do Projeto Next.js

**Covers:** [S2]

**Files:**
- Create: `/Users/mayconpacheco/Projects/landing-page-ig-wa/` (diretório do projeto)
- Create: `package.json`
- Create: `next.config.js`
- Create: `tailwind.config.js`
- Create: `tsconfig.json`
- Create: `app/layout.tsx`
- Create: `app/page.tsx`
- Create: `app/globals.css`

**Interfaces:**
- Nenhuma dependência (primeira task)

- [ ] **Step 1: Criar diretório do projeto**

```bash
mkdir -p /Users/mayconpacheco/Projects/landing-page-ig-wa
```

- [ ] **Step 2: Inicializar projeto Next.js**

```bash
cd /Users/mayconpacheco/Projects/landing-page-ig-wa
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*"
```

- [ ] **Step 3: Verificar se o projeto foi criado**

```bash
ls -la
```
Expected: `package.json`, `next.config.js`, `tailwind.config.js`, `app/` directory

- [ ] **Step 4: Commit inicial**

```bash
git init
git add .
git commit -m "feat: scaffold Next.js project with Tailwind"
```

---

### Task 2: Configurar Layout e Estilos Globais

**Covers:** [S4], [S5]

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`
- Create: `app/components/Header.tsx`

**Interfaces:**
- Consome: Estrutura do projeto (Task 1)
- Produz: Layout base com fonte Inter e estilos dark mode

- [ ] **Step 1: Atualizar globals.css com paleta de cores**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: #0a0a0a;
    --foreground: #ffffff;
    --accent: #00ff88;
    --muted: #a0a0a0;
    --card: #1a1a1a;
    --border: #2a2a2a;
  }

  body {
    @apply bg-background text-foreground;
  }
}
```

- [ ] **Step 2: Atualizar layout.tsx com fonte Inter**

```tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Instagram → WhatsApp Extractor',
  description: 'Extraia contatos do Instagram para WhatsApp automaticamente',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
```

- [ ] **Step 3: Criar componente Header**

```tsx
// app/components/Header.tsx
export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-accent font-bold text-xl">IG→WA</div>
        <nav className="hidden md:flex gap-6 text-sm text-muted">
          <a href="#como-funciona" className="hover:text-foreground">Como funciona</a>
          <a href="#recursos" className="hover:text-foreground">Recursos</a>
          <a href="#depoimentos" className="hover:text-foreground">Depoimentos</a>
        </nav>
      </div>
    </header>
  )
}
```

- [ ] **Step 4: Atualizar page.tsx para usar Header**

```tsx
// app/page.tsx
import Header from './components/Header'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-20">
        <h1 className="text-4xl text-center text-accent">Landing Page</h1>
      </div>
    </main>
  )
}
```

- [ ] **Step 5: Verificar se o projeto compila**

```bash
npm run dev
```
Expected: Servidor inicia sem erros

- [ ] **Step 6: Commit**

```bash
git add .
git commit -m "feat: add layout, global styles, and header component"
```

---

### Task 3: Criar Hero Section

**Covers:** [S3], [S4]

**Files:**
- Create: `app/components/Hero.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Consome: Header (Task 2)
- Produz: Hero com formulário de captura

- [ ] **Step 1: Criar componente Hero**

```tsx
// app/components/Hero.tsx
'use client'

import { useState } from 'react'

export default function Hero() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Integrar com serviço de email
    console.log('Lead capturado:', { name, email })
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-4xl text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Extraia contatos do{' '}
          <span className="text-accent">Instagram</span> para{' '}
          <span className="text-accent">WhatsApp</span>
        </h1>
        <p className="text-xl text-muted mb-8 max-w-2xl mx-auto">
          Cruze sua lista de seguidores com números de WhatsApp automaticamente.
          Encontre clientes e contatos em minutos.
        </p>
        
        <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
          <input
            type="text"
            placeholder="Seu nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:border-accent text-foreground placeholder-muted"
            required
          />
          <input
            type="email"
            placeholder="Seu email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:border-accent text-foreground placeholder-muted"
            required
          />
          <button
            type="submit"
            className="w-full py-3 bg-accent text-background font-semibold rounded-lg hover:opacity-90 transition-opacity"
          >
            Começar agora
          </button>
        </form>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Atualizar page.tsx para usar Hero**

```tsx
// app/page.tsx
import Header from './components/Header'
import Hero from './components/Hero'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
    </main>
  )
}
```

- [ ] **Step 3: Verificar renderização**

```bash
npm run dev
```
Expected: Hero aparece com formulário funcional

- [ ] **Step 4: Commit**

```bash
git add .
git commit -m "feat: add hero section with lead capture form"
```

---

### Task 4: Criar HowItWorks Section

**Covers:** [S3]

**Files:**
- Create: `app/components/HowItWorks.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Consome: Hero (Task 3)
- Produz: Seção de 3 passos visuais

- [ ] **Step 1: Criar componente HowItWorks**

```tsx
// app/components/HowItWorks.tsx
const steps = [
  {
    number: '01',
    title: 'Exporte seus dados',
    description: 'Baixe seus seguidores e seguidos do Instagram em JSON',
  },
  {
    number: '02',
    title: 'Rode o script',
    description: 'Execute o extrator e cruze os dados automaticamente',
  },
  {
    number: '03',
    title: 'Receba os contatos',
    description: 'Obtenha os números de WhatsApp validados em uma planilha',
  },
]

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Como funciona
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="text-center p-6">
              <div className="text-5xl font-bold text-accent mb-4">{step.number}</div>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-muted">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Atualizar page.tsx**

```tsx
// app/page.tsx
import Header from './components/Header'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <HowItWorks />
    </main>
  )
}
```

- [ ] **Step 3: Verificar renderização**

```bash
npm run dev
```
Expected: Seção "Como funciona" aparece com 3 passos

- [ ] **Step 4: Commit**

```bash
git add .
git commit -m "feat: add how it works section"
```

---

### Task 5: Criar Features Section

**Covers:** [S3]

**Files:**
- Create: `app/components/Features.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Consome: HowItWorks (Task 4)
- Produz: Lista de recursos

- [ ] **Step 1: Criar componente Features**

```tsx
// app/components/Features.tsx
const features = [
  { icon: '⚡', title: 'Extração automática', description: 'Processamento em lote com delays inteligentes' },
  { icon: '🔒', title: 'Modo anônimo', description: 'Funciona sem login do Instagram' },
  { icon: '📊', title: 'Exportação Excel', description: 'Resultados organizados em planilha' },
  { icon: '💾', title: 'Checkpoint', description: 'Retome de onde parou a qualquer momento' },
  { icon: '🛡️', title: 'Detecção de bloqueio', description: 'Pausa automática em challenges' },
  { icon: '🎯', title: 'Alta precisão', description: 'Validação de números em formato E.164' },
]

export default function Features() {
  return (
    <section id="recursos" className="py-20 px-4 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Recursos
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div key={feature.title} className="p-6 bg-card border border-border rounded-lg">
              <div className="text-3xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Atualizar page.tsx**

```tsx
// app/page.tsx
import Header from './components/Header'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import Features from './components/Features'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <HowItWorks />
      <Features />
    </main>
  )
}
```

- [ ] **Step 3: Verificar renderização**

```bash
npm run dev
```
Expected: Grid de 6 features aparece

- [ ] **Step 4: Commit**

```bash
git add .
git commit -m "feat: add features section"
```

---

### Task 6: Criar Testimonials Section

**Covers:** [S3]

**Files:**
- Create: `app/components/Testimonials.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Consome: Features (Task 5)
- Produz: Cards de depoimentos

- [ ] **Step 1: Criar componente Testimonials**

```tsx
// app/components/Testimonials.tsx
const testimonials = [
  {
    name: 'Carlos Silva',
    role: 'Growth Hacker',
    text: 'Encontrei 500 contatos qualificados em 10 minutos. Ferramenta indispensável.',
  },
  {
    name: 'Ana Santos',
    role: 'Social Media',
    text: 'Automatizei todo o processo de captação. Economizo horas por semana.',
  },
  {
    name: 'Pedro Costa',
    role: 'Empreendedor',
    text: 'Aumentei minhas vendas em 40% usando os contatos extraídos.',
  },
]

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Depoimentos
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="p-6 bg-card border border-border rounded-lg">
              <p className="text-muted mb-4 italic">"{t.text}"</p>
              <div>
                <div className="font-semibold">{t.name}</div>
                <div className="text-sm text-muted">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Atualizar page.tsx**

```tsx
// app/page.tsx
import Header from './components/Header'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import Features from './components/Features'
import Testimonials from './components/Testimonials'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <HowItWorks />
      <Features />
      <Testimonials />
    </main>
  )
}
```

- [ ] **Step 3: Verificar renderização**

```bash
npm run dev
```
Expected: 3 cards de depoimento aparecem

- [ ] **Step 4: Commit**

```bash
git add .
git commit -m "feat: add testimonials section"
```

---

### Task 7: Criar CTA Final e Footer

**Covers:** [S3], [S7]

**Files:**
- Create: `app/components/CTA.tsx`
- Create: `app/components/Footer.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Consome: Testimonials (Task 6)
- Produz: CTA final com WhatsApp + Footer

- [ ] **Step 1: Criar componente CTA**

```tsx
// app/components/CTA.tsx
'use client'

import { useState } from 'react'

export default function CTA() {
  const [email, setEmail] = useState('')

  const handleWhatsApp = () => {
    window.open('https://wa.me/5511999999999?text=Olá! Quero saber mais sobre o Extractor', '_blank')
  }

  return (
    <section className="py-20 px-4 bg-accent/10">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Pronto para começar?
        </h2>
        <p className="text-muted mb-8">
          Cadastre-se e receba acesso antecipado + tutorial completo
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
          <input
            type="email"
            placeholder="Seu email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:border-accent text-foreground placeholder-muted"
          />
          <button
            onClick={handleWhatsApp}
            className="w-full sm:w-auto px-6 py-3 bg-accent text-background font-semibold rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            Falar no WhatsApp
          </button>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Criar componente Footer**

```tsx
// app/components/Footer.tsx
export default function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-border">
      <div className="max-w-6xl mx-auto text-center text-sm text-muted">
        <p className="mb-2">
          ⚠️ Use esta ferramenta de forma responsável e em conformidade com a LGPD
        </p>
        <p>© 2026 Instagram → WhatsApp Extractor. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}
```

- [ ] **Step 3: Atualizar page.tsx**

```tsx
// app/page.tsx
import Header from './components/Header'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import Features from './components/Features'
import Testimonials from './components/Testimonials'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <HowItWorks />
      <Features />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  )
}
```

- [ ] **Step 4: Verificar renderização completa**

```bash
npm run dev
```
Expected: Página completa com todas as seções

- [ ] **Step 5: Commit**

```bash
git add .
git commit -m "feat: add CTA section and footer"
```

---

### Task 8: Build e Verificação Final

**Covers:** [S6]

**Files:**
- Nenhuma modificação

**Interfaces:**
- Consome: Todas as tasks anteriores
- Produz: Build de produção verificado

- [ ] **Step 1: Rodar build de produção**

```bash
npm run build
```
Expected: Build sem erros

- [ ] **Step 2: Verificar output**

```bash
ls -la .next/
```
Expected: Diretório `.next` criado com arquivos estáticos

- [ ] **Step 3: Rodar verificação de tipos**

```bash
npm run lint
```
Expected: Sem erros de lint

- [ ] **Step 4: Commit final**

```bash
git add .
git commit -m "chore: final build verification"
```

---

### Task 9: Documentação e Deploy

**Covers:** [S6]

**Files:**
- Create: `README.md`
- Create: `.gitignore`

**Interfaces:**
- Consome: Task 8
- Produz: Projeto documentado e pronto para deploy

- [ ] **Step 1: Criar README.md**

```markdown
# Instagram → WhatsApp Extractor - Landing Page

Landing page para captação de leads do Instagram → WhatsApp Extractor.

## Tecnologias
- React 18
- Next.js 14 (App Router)
- Tailwind CSS 3
- TypeScript

## Setup

```bash
npm install
npm run dev
```

## Deploy

Deploy automático via Vercel ao fazer push na branch main.

## Estrutura

```
app/
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── HowItWorks.tsx
│   ├── Features.tsx
│   ├── Testimonials.tsx
│   ├── CTA.tsx
│   └── Footer.tsx
├── layout.tsx
├── page.tsx
└── globals.css
```
```

- [ ] **Step 2: Criar .gitignore**

```
node_modules/
.next/
.env
.env.local
```

- [ ] **Step 3: Commit final**

```bash
git add .
git commit -m "docs: add README and gitignore"
```
