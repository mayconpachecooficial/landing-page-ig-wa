# Landing Page: Instagram → WhatsApp Extractor

## [S1] Problema
Criar uma landing page para gerar leads do produto Instagram → WhatsApp Extractor. A página deve ser moderna, com estilo dark mode tech, e oferecer captura híbrida de leads (formulário de email + botão WhatsApp).

## [S2] Stack Tecnológica
- **Framework**: React + Next.js (App Router)
- **Estilo**: Tailwind CSS
- **Deploy**: Vercel (SSG - Static Site Generation)
- **Idioma**: Português (BR)

## [S3] Paleta de Cores
| Elemento | Cor | Hex |
|----------|-----|-----|
| Fundo principal | Preto | `#0a0a0a` |
| Fundo cards | Cinza escuro | `#1a1a1a` |
| Bordas | Cinza médio | `#2a2a2a` |
| Acento principal | Verde neon | `#00ff88` |
| Texto principal | Branco | `#ffffff` |
| Texto secundário | Cinza claro | `#a0a0a0` |

## [S4] Estrutura de Componentes

### Hero
- Título: "Extraia contatos do Instagram para WhatsApp"
- Subtítulo: benefit-driven copy
- Formulário de captura (nome + email)
- CTA: "Começar agora"

### HowItWorks
- 3 passos com ícones:
  1. Exporte seus dados do Instagram
  2. Rode o script de extração
  3. Receba os contatos no WhatsApp

### Features
- Lista de recursos com ícones:
  - Extração automática
  - Modo anônimo e logado
  - Exportação para Excel
  - Checkpoint automático
  - Detecção de bloqueio

### Testimonials
- 3 cards de depoimentos (placeholder)
- Avatar + nome + cargo

### CTA Final
- Formulário de captura (email)
- Botão "Falar no WhatsApp"
- Texto de urgência

### Footer
- Links sociais
- Disclaimer legal
- Copyright

## [S5] Responsividade
- Mobile-first
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Menu hamburger em mobile

## [S6] Performance
- Imagens otimizadas (WebP)
- Lazy loading
- Fontes: Inter ou similar (Google Fonts)
- Meta tags para SEO

## [S7] Conversão
- Formulário: validação client-side
- WhatsApp: link direto para número configurável
- A/B testing ready (elementos data-*)
