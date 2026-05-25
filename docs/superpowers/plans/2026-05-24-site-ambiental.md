# Site Tecnologia e Saúde Ambiental — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Criar um site informativo single-page em React + Vite com 6 seções sobre saúde ambiental e descarte de resíduos, responsivo, com menu fixo e scroll suave.

**Architecture:** App.jsx renderiza Navbar fixo + 6 componentes de seção em sequência vertical, cada um com um `id` HTML. O scroll suave é feito via `scrollIntoView({ behavior: 'smooth' })` nos links da Navbar. Sem roteamento — tudo numa única página.

**Tech Stack:** React 18, Vite, Tailwind CSS v3, shadcn/ui (Button, Card, Badge), Lucide React, Vitest + @testing-library/react

---

## Mapa de Arquivos

| Arquivo | Responsabilidade |
|---|---|
| `vite.config.js` | Config Vite, alias `@/→src/`, base `./`, config Vitest |
| `tailwind.config.js` | Content paths, extensões de tema shadcn |
| `src/index.css` | Diretivas Tailwind + variáveis CSS shadcn |
| `src/main.jsx` | Entry point React |
| `src/App.jsx` | Raiz: Navbar + 6 seções |
| `src/test/setup.js` | Setup @testing-library/jest-dom + mock scrollIntoView |
| `src/components/Navbar.jsx` | Menu fixo responsivo com hamburguer mobile |
| `src/components/sections/Hero.jsx` | Hero fullscreen com CTA |
| `src/components/sections/Problema.jsx` | 3 cards sobre o problema |
| `src/components/sections/RiscosSaude.jsx` | Doenças + grupos vulneráveis + dado OMS |
| `src/components/sections/ComoDescartar.jsx` | Ecopontos + materiais + orientações |
| `src/components/sections/Legislacao.jsx` | PNRS + direitos e deveres |
| `src/components/sections/SobreProjeto.jsx` | Info do projeto + ODS + footer |
| `src/components/ui/` | Componentes gerados pelo shadcn CLI |
| `src/lib/utils.js` | Utilitário `cn()` gerado pelo shadcn CLI |
| `src/__tests__/Navbar.test.jsx` | Testes do Navbar |
| `src/__tests__/sections.test.jsx` | Testes das 6 seções |

---

## Task 1: Scaffold do projeto Vite + React

**Files:**
- Create: `package.json`, `index.html`, `src/main.jsx`, `src/App.jsx`

- [ ] **Step 1: Criar o projeto Vite no diretório atual**

No diretório `D:\1. Programação\Projetos\tecnologia-saude-ambiental`, rode:
```bash
npm create vite@latest . -- --template react
```
Quando perguntar "Current directory is not empty. Remove existing files and continue?" responda `y`.

- [ ] **Step 2: Instalar dependências base**
```bash
npm install
```

- [ ] **Step 3: Verificar que o projeto inicia**
```bash
npm run dev
```
Esperado: servidor rodando em `http://localhost:5173`. Pare com Ctrl+C.

- [ ] **Step 4: Limpar arquivos padrão do template**

Substitua o conteúdo de `src/App.jsx`:
```jsx
export default function App() {
  return <div>Tecnologia e Saúde Ambiental</div>
}
```

Substitua o conteúdo de `src/index.css` (deixe vazio por enquanto — será preenchido no Task 2):
```css
```

Delete `src/App.css` e `src/assets/react.svg` (podem ser removidos manualmente).

- [ ] **Step 5: Commit**
```bash
git init
git add .
git commit -m "feat: scaffold vite + react project"
```

---

## Task 2: Instalar e configurar Tailwind CSS

**Files:**
- Create: `tailwind.config.js`, `postcss.config.js`
- Modify: `src/index.css`

- [ ] **Step 1: Instalar Tailwind e dependências**
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

- [ ] **Step 2: Configurar content paths em `tailwind.config.js`**

Substitua o conteúdo gerado:
```js
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      colors: {},
    },
  },
  plugins: [],
}
```

- [ ] **Step 3: Adicionar diretivas Tailwind em `src/index.css`**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

- [ ] **Step 4: Verificar que Tailwind funciona**

Em `src/App.jsx`:
```jsx
export default function App() {
  return <div className="text-green-600 font-bold text-2xl p-8">Tecnologia e Saúde Ambiental</div>
}
```
Rode `npm run dev` — o texto deve aparecer verde e bold. Pare o servidor.

- [ ] **Step 5: Commit**
```bash
git add .
git commit -m "feat: add tailwind css"
```

---

## Task 3: Configurar shadcn/ui e adicionar componentes

**Files:**
- Create: `components.json`, `src/lib/utils.js`, `src/components/ui/button.jsx`, `src/components/ui/card.jsx`, `src/components/ui/badge.jsx`
- Modify: `vite.config.js`, `tailwind.config.js`, `src/index.css`

- [ ] **Step 1: Atualizar `vite.config.js` com alias de path**
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  base: './',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

- [ ] **Step 2: Instalar dependência de path resolution**
```bash
npm install -D @types/node
```

- [ ] **Step 3: Inicializar shadcn**
```bash
npx shadcn@latest init
```

Responda às perguntas assim:
- Style: **Default**
- Base color: **Slate**
- CSS variables: **yes**

Isso cria `components.json`, atualiza `src/index.css` com variáveis CSS e `tailwind.config.js`.

- [ ] **Step 4: Adicionar componentes shadcn necessários**
```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add badge
```

- [ ] **Step 5: Verificar que os componentes foram criados**

Os arquivos `src/components/ui/button.jsx`, `src/components/ui/card.jsx` e `src/components/ui/badge.jsx` devem existir.

- [ ] **Step 6: Commit**
```bash
git add .
git commit -m "feat: add shadcn/ui with button, card, badge"
```

---

## Task 4: Instalar Lucide React e configurar Vitest

**Files:**
- Modify: `vite.config.js`
- Create: `src/test/setup.js`

- [ ] **Step 1: Instalar Lucide React**
```bash
npm install lucide-react
```

- [ ] **Step 2: Instalar Vitest e Testing Library**
```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

- [ ] **Step 3: Atualizar `vite.config.js` com configuração de testes**
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  base: './',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.js',
  },
})
```

- [ ] **Step 4: Criar `src/test/setup.js`**
```js
import '@testing-library/jest-dom'

window.HTMLElement.prototype.scrollIntoView = vi.fn()
```

- [ ] **Step 5: Adicionar script de test em `package.json`**

Localize a seção `"scripts"` em `package.json` e adicione a entrada `"test"`:
```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "lint": "eslint .",
  "preview": "vite preview",
  "test": "vitest run",
  "test:watch": "vitest"
}
```

- [ ] **Step 6: Verificar setup de testes com um smoke test temporário**

Crie `src/__tests__/smoke.test.js`:
```js
import { describe, it, expect } from 'vitest'

describe('setup', () => {
  it('vitest works', () => {
    expect(1 + 1).toBe(2)
  })
})
```

Rode:
```bash
npm test
```
Esperado: `1 passed`.

Delete `src/__tests__/smoke.test.js` após confirmar.

- [ ] **Step 7: Commit**
```bash
git add .
git commit -m "feat: add lucide-react and vitest setup"
```

---

## Task 5: Construir Navbar (TDD)

**Files:**
- Create: `src/components/Navbar.jsx`, `src/__tests__/Navbar.test.jsx`

- [ ] **Step 1: Escrever o teste (falha esperada)**

Crie `src/__tests__/Navbar.test.jsx`:
```jsx
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Navbar from '../components/Navbar'

describe('Navbar', () => {
  it('renders logo text', () => {
    render(<Navbar />)
    expect(screen.getByText('Tecnologia e Saúde Ambiental')).toBeInTheDocument()
  })

  it('renders all 6 navigation links on desktop', () => {
    render(<Navbar />)
    expect(screen.getAllByText('Início').length).toBeGreaterThan(0)
    expect(screen.getAllByText('O Problema').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Riscos à Saúde').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Como Descartar').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Legislação').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Sobre').length).toBeGreaterThan(0)
  })

  it('mobile menu is hidden by default', () => {
    render(<Navbar />)
    const mobileMenu = screen.getByTestId('mobile-menu')
    expect(mobileMenu).not.toBeVisible()
  })

  it('clicking hamburger shows mobile menu', () => {
    render(<Navbar />)
    const toggleBtn = screen.getByLabelText('Toggle menu')
    fireEvent.click(toggleBtn)
    const mobileMenu = screen.getByTestId('mobile-menu')
    expect(mobileMenu).toBeVisible()
  })
})
```

- [ ] **Step 2: Rodar e confirmar falha**
```bash
npm test
```
Esperado: FAIL — `Cannot find module '../components/Navbar'`

- [ ] **Step 3: Implementar `src/components/Navbar.jsx`**
```jsx
import { useState } from 'react'
import { Menu, X, Leaf } from 'lucide-react'

const navLinks = [
  { label: 'Início', id: 'inicio' },
  { label: 'O Problema', id: 'problema' },
  { label: 'Riscos à Saúde', id: 'riscos' },
  { label: 'Como Descartar', id: 'descartar' },
  { label: 'Legislação', id: 'legislacao' },
  { label: 'Sobre', id: 'sobre' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav className="fixed top-0 z-50 w-full bg-green-900/95 backdrop-blur-sm shadow-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="h-6 w-6 text-green-300" />
            <span className="text-white font-semibold text-sm md:text-base">
              Tecnologia e Saúde Ambiental
            </span>
          </div>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-green-100 hover:text-green-300 transition-colors text-sm font-medium"
              >
                {link.label}
              </button>
            ))}
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <div
        data-testid="mobile-menu"
        className={`md:hidden bg-green-900 px-4 pb-4 ${menuOpen ? 'block' : 'hidden'}`}
      >
        {navLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => scrollTo(link.id)}
            className="block w-full text-left py-2 text-green-100 hover:text-green-300 transition-colors text-sm"
          >
            {link.label}
          </button>
        ))}
      </div>
    </nav>
  )
}
```

- [ ] **Step 4: Rodar testes e confirmar passagem**
```bash
npm test
```
Esperado: 4 passed

- [ ] **Step 5: Commit**
```bash
git add .
git commit -m "feat: add Navbar with mobile menu and smooth scroll"
```

---

## Task 6: Construir Hero section (TDD)

**Files:**
- Create: `src/components/sections/Hero.jsx`, `src/__tests__/sections.test.jsx`

- [ ] **Step 1: Escrever o teste**

Crie `src/__tests__/sections.test.jsx`:
```jsx
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Hero from '../components/sections/Hero'

describe('Hero', () => {
  it('has correct section id', () => {
    render(<Hero />)
    expect(document.getElementById('inicio')).toBeInTheDocument()
  })

  it('renders main title', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Tecnologia e Saúde Ambiental')
  })

  it('renders subtitle', () => {
    render(<Hero />)
    expect(screen.getByText('Informação que transforma comunidades')).toBeInTheDocument()
  })

  it('renders CTA button', () => {
    render(<Hero />)
    expect(screen.getByRole('button', { name: /saiba mais/i })).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Rodar e confirmar falha**
```bash
npm test
```
Esperado: FAIL — `Cannot find module '../components/sections/Hero'`

- [ ] **Step 3: Criar diretório e implementar `src/components/sections/Hero.jsx`**
```jsx
import { Leaf, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Hero() {
  const scrollToProblema = () => {
    document.getElementById('problema')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-900 via-green-800 to-blue-900 text-white px-4"
    >
      <div className="max-w-3xl mx-auto text-center">
        <div className="flex justify-center mb-6">
          <Leaf className="h-16 w-16 text-green-300" />
        </div>
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Tecnologia e Saúde Ambiental
        </h1>
        <p className="text-xl md:text-2xl text-green-200 mb-6">
          Informação que transforma comunidades
        </p>
        <p className="text-base md:text-lg text-green-100 mb-10 max-w-xl mx-auto">
          O descarte irregular de resíduos volumosos é um problema crescente nas cidades brasileiras.
          Móveis, eletrodomésticos e entulho jogados em vias públicas comprometem a saúde, o meio
          ambiente e a qualidade de vida das comunidades.
        </p>
        <Button
          onClick={scrollToProblema}
          size="lg"
          className="bg-green-500 hover:bg-green-400 text-white font-semibold px-8"
        >
          Saiba mais
          <ChevronDown className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Rodar testes**
```bash
npm test
```
Esperado: todos os testes passando (4 Navbar + 4 Hero)

- [ ] **Step 5: Commit**
```bash
git add .
git commit -m "feat: add Hero section"
```

---

## Task 7: Construir seção O Problema (TDD)

**Files:**
- Create: `src/components/sections/Problema.jsx`
- Modify: `src/__tests__/sections.test.jsx`

- [ ] **Step 1: Adicionar testes em `src/__tests__/sections.test.jsx`**

Adicione ao final do arquivo (após os testes do Hero):
```jsx
import Problema from '../components/sections/Problema'

describe('Problema', () => {
  it('has correct section id', () => {
    render(<Problema />)
    expect(document.getElementById('problema')).toBeInTheDocument()
  })

  it('renders 3 problem cards', () => {
    render(<Problema />)
    expect(screen.getByText('O que é o descarte irregular')).toBeInTheDocument()
    expect(screen.getByText('Por que a coleta pública não recolhe')).toBeInTheDocument()
    expect(screen.getByText('Riscos da queima irregular')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Rodar e confirmar falha**
```bash
npm test
```
Esperado: FAIL — `Cannot find module '../components/sections/Problema'`

- [ ] **Step 3: Implementar `src/components/sections/Problema.jsx`**
```jsx
import { Trash2, Truck, Flame } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const cards = [
  {
    icon: Trash2,
    iconColor: 'text-red-500',
    title: 'O que é o descarte irregular',
    text: 'O descarte irregular ocorre quando resíduos volumosos como móveis velhos, eletrodomésticos quebrados e entulho de construção são abandonados em calçadas, terrenos baldios ou vias públicas, fora dos pontos de coleta autorizados.',
  },
  {
    icon: Truck,
    iconColor: 'text-yellow-600',
    title: 'Por que a coleta pública não recolhe',
    text: 'O serviço de coleta urbana convencional é dimensionado para resíduos domésticos de pequeno volume. Itens volumosos exigem veículos e logística especiais, sendo excluídos da coleta regular — responsabilidade que recai sobre o próprio gerador.',
  },
  {
    icon: Flame,
    iconColor: 'text-orange-500',
    title: 'Riscos da queima irregular',
    text: 'A queima de resíduos sólidos libera monóxido de carbono, dioxinas e furanos — compostos altamente tóxicos. Essa prática ilegal causa doenças respiratórias, agrava condições crônicas e contamina o ar de toda a vizinhança.',
  },
]

export default function Problema() {
  return (
    <section id="problema" className="py-20 bg-gray-50 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 border-l-4 border-green-600 pl-4">
            O Problema
          </h2>
          <p className="text-gray-600 mt-3 pl-5">
            Entenda as causas e consequências do descarte irregular de resíduos volumosos.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map(({ icon: Icon, iconColor, title, text }) => (
            <Card key={title} className="shadow-md hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Icon className={`h-8 w-8 ${iconColor}`} />
                  <CardTitle className="text-lg">{title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm leading-relaxed">{text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Rodar testes**
```bash
npm test
```
Esperado: todos passando

- [ ] **Step 5: Commit**
```bash
git add .
git commit -m "feat: add O Problema section"
```

---

## Task 8: Construir seção Riscos à Saúde (TDD)

**Files:**
- Create: `src/components/sections/RiscosSaude.jsx`
- Modify: `src/__tests__/sections.test.jsx`

- [ ] **Step 1: Adicionar testes**

Adicione ao final de `src/__tests__/sections.test.jsx`:
```jsx
import RiscosSaude from '../components/sections/RiscosSaude'

describe('RiscosSaude', () => {
  it('has correct section id', () => {
    render(<RiscosSaude />)
    expect(document.getElementById('riscos')).toBeInTheDocument()
  })

  it('renders OMS data card', () => {
    render(<RiscosSaude />)
    expect(screen.getByText('Dado da OMS')).toBeInTheDocument()
  })

  it('renders vulnerable groups', () => {
    render(<RiscosSaude />)
    expect(screen.getByText('Crianças')).toBeInTheDocument()
    expect(screen.getByText('Idosos')).toBeInTheDocument()
    expect(screen.getByText('Asmáticos')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Rodar e confirmar falha**
```bash
npm test
```
Esperado: FAIL — `Cannot find module '../components/sections/RiscosSaude'`

- [ ] **Step 3: Implementar `src/components/sections/RiscosSaude.jsx`**
```jsx
import { AlertTriangle, Baby, Users, Wind, BarChart2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'

const doencas = [
  'Asma e bronquite crônica',
  'Irritação ocular e das vias aéreas superiores',
  'Doenças cardiovasculares',
  'Pneumonia e infecções respiratórias',
  'Risco aumentado de câncer de pulmão a longo prazo',
]

const gruposVulneraveis = [
  {
    icon: Baby,
    label: 'Crianças',
    desc: 'Pulmões em desenvolvimento são mais suscetíveis a danos permanentes causados por poluentes.',
  },
  {
    icon: Users,
    label: 'Idosos',
    desc: 'Sistema imunológico e respiratório enfraquecidos amplificam os efeitos da exposição à fumaça.',
  },
  {
    icon: Wind,
    label: 'Asmáticos',
    desc: 'Partículas finas desencadeiam crises agudas e reduzem progressivamente a capacidade pulmonar.',
  },
]

export default function RiscosSaude() {
  return (
    <section id="riscos" className="py-20 bg-blue-50 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 border-l-4 border-blue-600 pl-4">
            Riscos à Saúde
          </h2>
          <p className="text-gray-600 mt-3 pl-5">
            A fumaça da queima de lixo é um dos poluentes mais perigosos para a saúde humana.
          </p>
        </div>

        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="h-6 w-6 text-orange-500" />
            <h3 className="text-xl font-semibold text-gray-800">Doenças causadas pela fumaça</h3>
          </div>
          <ul className="space-y-2">
            {doencas.map((d) => (
              <li key={d} className="flex items-start gap-2 text-gray-700">
                <AlertTriangle className="h-4 w-4 text-red-400 mt-0.5 shrink-0" />
                {d}
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-10">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Grupos mais vulneráveis</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {gruposVulneraveis.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="bg-white rounded-lg p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="h-5 w-5 text-blue-600" />
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800 font-semibold">
                    {label}
                  </Badge>
                </div>
                <p className="text-gray-600 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <Card className="bg-blue-900 text-white border-none">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <BarChart2 className="h-10 w-10 text-blue-300 shrink-0 mt-1" />
              <div>
                <p className="text-lg font-semibold text-blue-200 mb-1">Dado da OMS</p>
                <p className="text-white leading-relaxed">
                  Segundo a Organização Mundial da Saúde, a poluição do ar é responsável por cerca de{' '}
                  <strong>7 milhões de mortes prematuras por ano</strong> em todo o mundo. A queima de
                  resíduos sólidos contribui diretamente para os índices de poluição do ar em áreas
                  urbanas e periurbanas.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Rodar testes**
```bash
npm test
```
Esperado: todos passando

- [ ] **Step 5: Commit**
```bash
git add .
git commit -m "feat: add Riscos à Saúde section"
```

---

## Task 9: Construir seção Como Descartar (TDD)

**Files:**
- Create: `src/components/sections/ComoDescartar.jsx`
- Modify: `src/__tests__/sections.test.jsx`

- [ ] **Step 1: Adicionar testes**

Adicione ao final de `src/__tests__/sections.test.jsx`:
```jsx
import ComoDescartar from '../components/sections/ComoDescartar'

describe('ComoDescartar', () => {
  it('has correct section id', () => {
    render(<ComoDescartar />)
    expect(document.getElementById('descartar')).toBeInTheDocument()
  })

  it('renders ecopoints card', () => {
    render(<ComoDescartar />)
    expect(screen.getByText('O que são Ecopontos?')).toBeInTheDocument()
  })

  it('renders accepted materials list', () => {
    render(<ComoDescartar />)
    expect(screen.getByText('Materiais Aceitos nos Ecopontos')).toBeInTheDocument()
    expect(screen.getByText('Móveis e Utensílios')).toBeInTheDocument()
    expect(screen.getByText('Eletrodomésticos e Eletrônicos')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Rodar e confirmar falha**
```bash
npm test
```
Esperado: FAIL — `Cannot find module '../components/sections/ComoDescartar'`

- [ ] **Step 3: Implementar `src/components/sections/ComoDescartar.jsx`**
```jsx
import { MapPin, Sofa, Zap, Hammer, Recycle, CheckCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const materiais = [
  { icon: Sofa, label: 'Móveis e Utensílios', color: 'text-amber-600' },
  { icon: Zap, label: 'Eletrodomésticos e Eletrônicos', color: 'text-yellow-500' },
  { icon: Hammer, label: 'Entulho de Construção', color: 'text-gray-500' },
  { icon: Recycle, label: 'Materiais Recicláveis em Geral', color: 'text-green-600' },
]

const orientacoes = [
  'Desmonte móveis grandes antes de levar ao ecoponto para facilitar o transporte.',
  'Remova pilhas e baterias de eletrodomésticos antes do descarte — esses itens têm pontos específicos.',
  'Eletrodomésticos com gás (geladeiras, ar-condicionado) devem ser entregues a técnicos credenciados.',
  'Para volumes muito grandes, verifique se o município oferece serviço de coleta agendada.',
  'Nunca abandone resíduos na calçada ou em terrenos baldios — isso é crime ambiental.',
]

export default function ComoDescartar() {
  return (
    <section id="descartar" className="py-20 bg-white px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 border-l-4 border-green-600 pl-4">
            Como Descartar Corretamente
          </h2>
          <p className="text-gray-600 mt-3 pl-5">
            Existem formas seguras, gratuitas e legais de descartar seus resíduos volumosos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <Card className="shadow-md">
            <CardHeader>
              <div className="flex items-center gap-3">
                <MapPin className="h-7 w-7 text-green-600" />
                <CardTitle>O que são Ecopontos?</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">
                Ecopontos são locais públicos gratuitos destinados ao descarte de resíduos volumosos,
                recicláveis e de construção civil. Funcionam como pontos de entrega voluntária, sem
                necessidade de agendamento na maioria dos municípios.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Para localizar o ecoponto mais próximo, acesse o site ou aplicativo da prefeitura do
                seu município ou consulte a Secretaria de Meio Ambiente local.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardHeader>
              <CardTitle>Materiais Aceitos nos Ecopontos</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {materiais.map(({ icon: Icon, label, color }) => (
                  <li key={label} className="flex items-center gap-3">
                    <Icon className={`h-6 w-6 ${color} shrink-0`} />
                    <span className="text-gray-700 text-sm">{label}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="bg-green-50 rounded-xl p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Orientações para Móveis e Eletrodomésticos
          </h3>
          <ul className="space-y-3">
            {orientacoes.map((o) => (
              <li key={o} className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                <span className="text-gray-700 text-sm">{o}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Rodar testes**
```bash
npm test
```
Esperado: todos passando

- [ ] **Step 5: Commit**
```bash
git add .
git commit -m "feat: add Como Descartar section"
```

---

## Task 10: Construir seção Legislação (TDD)

**Files:**
- Create: `src/components/sections/Legislacao.jsx`
- Modify: `src/__tests__/sections.test.jsx`

- [ ] **Step 1: Adicionar testes**

Adicione ao final de `src/__tests__/sections.test.jsx`:
```jsx
import Legislacao from '../components/sections/Legislacao'

describe('Legislacao', () => {
  it('has correct section id', () => {
    render(<Legislacao />)
    expect(document.getElementById('legislacao')).toBeInTheDocument()
  })

  it('renders PNRS law card', () => {
    render(<Legislacao />)
    expect(screen.getByText(/Lei 12\.305\/2010/)).toBeInTheDocument()
  })

  it('renders rights and duties sections', () => {
    render(<Legislacao />)
    expect(screen.getByText('Direitos do Cidadão')).toBeInTheDocument()
    expect(screen.getByText('Deveres do Cidadão')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Rodar e confirmar falha**
```bash
npm test
```
Esperado: FAIL — `Cannot find module '../components/sections/Legislacao'`

- [ ] **Step 3: Implementar `src/components/sections/Legislacao.jsx`**
```jsx
import { Scale, ShieldCheck, ClipboardList } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const direitos = [
  'Acesso ao serviço público de coleta e tratamento de resíduos sólidos.',
  'Transparência sobre a destinação dos resíduos coletados.',
  'Informação sobre os locais de entrega voluntária (ecopontos) disponíveis no município.',
  'Participação na formulação de políticas locais de gestão de resíduos.',
]

const deveres = [
  'Acondicionar e disponibilizar os resíduos de forma adequada para a coleta.',
  'Não descartar resíduos volumosos em locais não autorizados.',
  'Não realizar a queima de resíduos sólidos a céu aberto.',
  'Levar resíduos especiais (pilhas, eletrônicos, medicamentos) aos pontos de coleta específicos.',
]

export default function Legislacao() {
  return (
    <section id="legislacao" className="py-20 bg-green-50 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <Scale className="h-8 w-8 text-green-700" />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Legislação</h2>
          </div>
          <p className="text-gray-600 mt-1">
            Conheça seus direitos e deveres segundo a legislação brasileira.
          </p>
        </div>

        <Card className="mb-8 shadow-md border-l-4 border-green-600">
          <CardHeader>
            <CardTitle className="text-green-800">
              Lei 12.305/2010 — Política Nacional de Resíduos Sólidos (PNRS)
            </CardTitle>
          </CardHeader>
          <CardContent className="text-gray-700 text-sm leading-relaxed space-y-3">
            <p>
              A PNRS é o principal marco legal sobre resíduos sólidos no Brasil. Ela institui a
              responsabilidade compartilhada pelo ciclo de vida dos produtos entre fabricantes,
              importadores, distribuidores, comerciantes, consumidores e titulares dos serviços de
              limpeza urbana.
            </p>
            <p>
              A lei proíbe expressamente o lançamento de resíduos em locais não autorizados, a queima
              a céu aberto e o funcionamento de lixões. Prevê também a implementação da{' '}
              <strong>logística reversa</strong> — sistema pelo qual os fabricantes devem recolher e
              dar destinação adequada a produtos como embalagens, eletrônicos, pilhas e medicamentos.
            </p>
            <p>
              O descumprimento pode resultar em multas, interdição de atividades e responsabilização
              civil e criminal.
            </p>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="shadow-md">
            <CardHeader>
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-6 w-6 text-green-700" />
                <CardTitle className="text-green-800">Direitos do Cidadão</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {direitos.map((d) => (
                  <li key={d} className="flex items-start gap-2 text-gray-700 text-sm">
                    <ShieldCheck className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                    {d}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardHeader>
              <div className="flex items-center gap-3">
                <ClipboardList className="h-6 w-6 text-blue-700" />
                <CardTitle className="text-blue-800">Deveres do Cidadão</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {deveres.map((d) => (
                  <li key={d} className="flex items-start gap-2 text-gray-700 text-sm">
                    <ClipboardList className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
                    {d}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Rodar testes**
```bash
npm test
```
Esperado: todos passando

- [ ] **Step 5: Commit**
```bash
git add .
git commit -m "feat: add Legislacao section"
```

---

## Task 11: Construir seção Sobre o Projeto (TDD)

**Files:**
- Create: `src/components/sections/SobreProjeto.jsx`
- Modify: `src/__tests__/sections.test.jsx`

- [ ] **Step 1: Adicionar testes**

Adicione ao final de `src/__tests__/sections.test.jsx`:
```jsx
import SobreProjeto from '../components/sections/SobreProjeto'

describe('SobreProjeto', () => {
  it('has correct section id', () => {
    render(<SobreProjeto />)
    expect(document.getElementById('sobre')).toBeInTheDocument()
  })

  it('renders project name', () => {
    render(<SobreProjeto />)
    expect(screen.getByText('PROJETO EXTENSÃO 2')).toBeInTheDocument()
  })

  it('renders ODS badges', () => {
    render(<SobreProjeto />)
    expect(screen.getByText('ODS 3')).toBeInTheDocument()
    expect(screen.getByText('ODS 11')).toBeInTheDocument()
    expect(screen.getByText('ODS 12')).toBeInTheDocument()
  })

  it('renders footer copyright', () => {
    render(<SobreProjeto />)
    expect(screen.getByText(/Tecnologia e Saúde Ambiental/)).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Rodar e confirmar falha**
```bash
npm test
```
Esperado: FAIL — `Cannot find module '../components/sections/SobreProjeto'`

- [ ] **Step 3: Implementar `src/components/sections/SobreProjeto.jsx`**
```jsx
import { Target, GraduationCap } from 'lucide-react'

const ods = [
  { num: 3, label: 'Saúde e Bem-Estar', color: 'bg-green-500' },
  { num: 11, label: 'Cidades Sustentáveis', color: 'bg-orange-500' },
  { num: 12, label: 'Consumo Responsável', color: 'bg-yellow-600' },
]

export default function SobreProjeto() {
  return (
    <section id="sobre" className="py-20 bg-gradient-to-br from-green-800 to-green-900 text-white px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex justify-center mb-4">
          <GraduationCap className="h-14 w-14 text-green-300" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-2">Sobre o Projeto</h2>
        <p className="text-green-300 font-semibold text-lg mb-1">PROJETO EXTENSÃO 2</p>
        <p className="text-green-200 text-sm mb-8">
          Atividades de Extensão: Integração de Competências em Análise e Desenvolvimento de Sistemas I — Turma 001
        </p>

        <p className="text-green-100 leading-relaxed mb-8 max-w-2xl mx-auto">
          Este projeto de extensão universitária tem como objetivo levar informação de qualidade sobre
          o descarte correto de resíduos sólidos e os riscos à saúde provocados pela queima irregular
          de lixo. Por meio da tecnologia e da comunicação acessível, buscamos contribuir para a
          conscientização ambiental e a melhoria da qualidade de vida nas comunidades.
        </p>

        <div className="mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Target className="h-5 w-5 text-green-300" />
            <h3 className="text-lg font-semibold text-green-200">ODS Relacionados</h3>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {ods.map(({ num, label, color }) => (
              <div key={num} className={`${color} rounded-lg px-4 py-2 flex items-center gap-2`}>
                <Target className="h-4 w-4 text-white" />
                <span className="text-white font-semibold text-sm">ODS {num}</span>
                <span className="text-white/80 text-sm">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-green-700 mt-12 pt-6 text-center">
        <p className="text-green-400 text-sm">© 2025 Tecnologia e Saúde Ambiental</p>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Rodar testes**
```bash
npm test
```
Esperado: todos passando

- [ ] **Step 5: Commit**
```bash
git add .
git commit -m "feat: add Sobre o Projeto section with footer"
```

---

## Task 12: Montar App.jsx e verificar no browser

**Files:**
- Modify: `src/App.jsx`, `src/main.jsx`

- [ ] **Step 1: Substituir `src/App.jsx`**
```jsx
import Navbar from './components/Navbar'
import Hero from './components/sections/Hero'
import Problema from './components/sections/Problema'
import RiscosSaude from './components/sections/RiscosSaude'
import ComoDescartar from './components/sections/ComoDescartar'
import Legislacao from './components/sections/Legislacao'
import SobreProjeto from './components/sections/SobreProjeto'

export default function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <main className="pt-16">
        <Hero />
        <Problema />
        <RiscosSaude />
        <ComoDescartar />
        <Legislacao />
        <SobreProjeto />
      </main>
    </div>
  )
}
```

- [ ] **Step 2: Verificar `src/main.jsx` está correto**

O arquivo deve conter:
```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

- [ ] **Step 3: Rodar todos os testes**
```bash
npm test
```
Esperado: todos passando (Navbar: 4, Hero: 4, Problema: 2, RiscosSaude: 3, ComoDescartar: 3, Legislacao: 3, SobreProjeto: 4 = 23 testes)

- [ ] **Step 4: Iniciar o servidor de desenvolvimento**
```bash
npm run dev
```
Abrir `http://localhost:5173` e verificar manualmente:
- [ ] Hero aparece fullscreen com gradiente verde/azul
- [ ] Navbar fixa no topo com logo e links
- [ ] Clicar em cada link do menu rola suavemente para a seção correta
- [ ] Menu hamburguer funciona em viewport mobile (resize do browser para < 768px)
- [ ] Todas as 6 seções renderizam corretamente
- [ ] Cards e badges do shadcn aparecem estilizados

Parar o servidor com Ctrl+C após verificação.

- [ ] **Step 5: Commit**
```bash
git add .
git commit -m "feat: wire up App.jsx with all sections"
```

---

## Task 13: Build de produção e configuração para deploy

**Files:**
- Verify: `vite.config.js` (base './' já configurado no Task 3)

- [ ] **Step 1: Rodar o build de produção**
```bash
npm run build
```
Esperado: diretório `dist/` criado sem erros.

- [ ] **Step 2: Testar o build localmente**
```bash
npm run preview
```
Abrir a URL indicada (normalmente `http://localhost:4173`) e verificar que o site funciona identicamente ao dev. Pare o servidor.

- [ ] **Step 3: Criar `.gitignore` se não existir**

Verifique que `dist/` está no `.gitignore`. O template Vite já inclui isso — confirme que o arquivo contém:
```
dist
node_modules
```

- [ ] **Step 4: Commit final**
```bash
git add .
git commit -m "feat: production build verified, site ready for deploy"
```

- [ ] **Step 5: Instruções de deploy**

**Vercel:** conecte o repositório no painel da Vercel — zero configuração necessária, detecta Vite automaticamente.

**GitHub Pages:** no repositório GitHub, vá em Settings → Pages → Source: GitHub Actions, e use o workflow abaixo. Crie `.github/workflows/deploy.yml`:
```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
      - id: deployment
        uses: actions/deploy-pages@v4
```

- [ ] **Step 6: Commit do workflow (se GitHub Pages for necessário)**
```bash
git add .github/workflows/deploy.yml
git commit -m "ci: add GitHub Pages deploy workflow"
```
