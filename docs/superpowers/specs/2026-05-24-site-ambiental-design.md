# Design Spec — Site Tecnologia e Saúde Ambiental

**Data:** 2026-05-24  
**Projeto:** PROJETO EXTENSÃO 2 — Atividades de Extensão: Integração de Competências em Análise e Desenvolvimento de Sistemas I — Turma 001  
**Tipo:** Site informativo, single-page, React + Vite  
**Deploy:** GitHub Pages + Vercel

---

## Stack Tecnológico

- **Framework:** React 18 + Vite
- **Estilos:** Tailwind CSS v3
- **Componentes:** shadcn/ui
- **Ícones:** Lucide React
- **Linguagem:** Português (Brasil)

---

## Estrutura de Arquivos

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── Problema.jsx
│   │   ├── RiscosSaude.jsx
│   │   ├── ComoDescartar.jsx
│   │   ├── Legislacao.jsx
│   │   └── SobreProjeto.jsx
│   └── ui/                  ← componentes gerados pelo shadcn/ui CLI
├── App.jsx
├── main.jsx
└── index.css
```

---

## Arquitetura Geral

`App.jsx` é o ponto de entrada: renderiza `<Navbar>` fixo no topo seguido das 6 seções em sequência vertical. Cada seção recebe um `id` HTML correspondente ao seu link no menu. O scroll suave é feito via `element.scrollIntoView({ behavior: 'smooth' })` chamado nos links da Navbar.

---

## Paleta de Cores

| Token Tailwind       | Uso                                      |
|----------------------|------------------------------------------|
| `green-900`          | Navbar, Hero, Sobre o Projeto (fundo)    |
| `green-800`          | Gradientes, destaques                    |
| `green-600`          | Decorações, bordas, ícones               |
| `blue-900`           | Card OMS, Hero gradient fim              |
| `blue-50`            | Fundo seção Riscos à Saúde               |
| `green-50`           | Fundo seção Legislação                   |
| `white` / `gray-50`  | Fundo seções O Problema e Como Descartar |

---

## Componentes

### Navbar
- `fixed top-0 z-50`, fundo `bg-green-900/95` com `backdrop-blur-sm`
- Logo/título à esquerda: "Tecnologia e Saúde Ambiental"
- Links de navegação à direita: Início · O Problema · Riscos à Saúde · Como Descartar · Legislação · Sobre
- Mobile: menu hamburguer com estado React (`useState`), ícones `Menu` / `X` do Lucide
- Hover: transição de cor `text-green-300`

### Hero (id="inicio")
- `min-h-screen`, gradiente `from-green-900 via-green-800 to-blue-900`, texto centralizado
- Ícone `Leaf` do Lucide acima do título
- Título: "Tecnologia e Saúde Ambiental" — `text-4xl md:text-6xl font-bold text-white`
- Subtítulo: "Informação que transforma comunidades" — `text-xl text-green-200`
- Parágrafo de chamada sobre o problema do descarte irregular
- Botão shadcn `<Button>` "Saiba mais" → scroll suave para `#problema`

### O Problema (id="problema")
- Fundo `bg-white` / `bg-gray-50`
- Título de seção com linha decorativa `border-l-4 border-green-600`
- Grid `grid-cols-1 md:grid-cols-3 gap-6`
- 3 Cards shadcn:
  1. `Trash2` — O que é descarte irregular
  2. `Truck` — Por que a coleta pública não recolhe
  3. `Flame` — Riscos da queima irregular

### Riscos à Saúde (id="riscos")
- Fundo `bg-blue-50`
- **Bloco 1:** Lista de doenças com ícone `AlertTriangle` (cor laranja/vermelho)
- **Bloco 2:** 3 grupos vulneráveis com badges shadcn `<Badge>` + ícones `Baby`, `Users`, `Wind`
- **Bloco 3:** Card destacado `bg-blue-900 text-white` com dado da OMS + ícone `BarChart2`

### Como Descartar Corretamente (id="descartar")
- Fundo `bg-white`
- Grid `grid-cols-1 md:grid-cols-2 gap-8`
- **Esquerda:** Card com `MapPin` — O que são ecopontos e como funcionam
- **Direita:** Lista de materiais aceitos com ícones por categoria:
  - `Sofa` — Móveis
  - `Zap` — Eletrodomésticos
  - `Hammer` — Entulho/construção
  - `Recycle` — Recicláveis em geral
- **Rodapé da seção:** lista de orientações com `CheckCircle` verde

### Legislação (id="legislacao")
- Fundo `bg-green-50`
- Ícone `Scale` ao lado do título
- Card principal: resumo da Lei 12.305/2010 (PNRS) — princípios, responsabilidade compartilhada, logística reversa
- Grid `grid-cols-1 md:grid-cols-2`:
  - `ShieldCheck` — Direitos do cidadão
  - `ClipboardList` — Deveres do cidadão

### Sobre o Projeto (id="sobre")
- Gradiente `from-green-800 to-green-900`, texto branco
- Nome: **PROJETO EXTENSÃO 2**
- Subtítulo: "Atividades de Extensão: Integração de Competências em Análise e Desenvolvimento de Sistemas I — Turma 001"
- Parágrafo: objetivo do projeto (conscientização sobre descarte e saúde ambiental)
- ODS relacionados — 3 badges com ícone `Target`:
  - ODS 3 — Saúde e Bem-Estar
  - ODS 11 — Cidades Sustentáveis
  - ODS 12 — Consumo Responsável

### Footer
- Simples, dentro da seção Sobre: `© 2025 Tecnologia e Saúde Ambiental`

---

## Responsividade

- Mobile-first com breakpoints Tailwind (`md:`, `lg:`)
- Navbar: hamburguer em mobile, links inline em desktop
- Grids: `grid-cols-1` por padrão, `md:grid-cols-2` ou `md:grid-cols-3` em desktop
- Tipografia: `text-2xl md:text-4xl` para títulos de seção

---

## Scroll Suave

Implementado via JavaScript puro em cada link da Navbar:
```js
document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' })
```
Sem dependência de biblioteca de scroll.

---

## Configuração de Deploy

- **Vercel:** zero config (detecta Vite automaticamente)
- **GitHub Pages:** `vite.config.js` com `base: './'` (caminho relativo) para evitar 404 em assets

---






## Conteúdo — Textos Principais

Todos os textos são em português (BR). O conteúdo é informativo/educativo, sem formulários de contato.

---

## Fora do Escopo

- Formulário de contato
- Backend / API
- Autenticação
- Dark mode
- Múltiplos idiomas
