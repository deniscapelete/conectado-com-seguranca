# Conectado com Segurança — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Adapt the existing React/Vite environmental site into a digital security education site called "Conectado com Segurança" for low-literacy audiences in peripheral communities.

**Architecture:** Six sections replace the six existing ones (1-to-1 file rename + rewrite). `Navbar` and `Hero` are modified in-place. `App.jsx` import list is updated in the final task. Old section files are deleted only after the new ones are wired up.

**Tech Stack:** React 18, Vite, Tailwind CSS 3, shadcn/ui (Button, Card, Badge), lucide-react, Vitest + Testing Library

---

## File Map

| Action | Path |
|--------|------|
| Modify | `index.html` |
| Modify | `src/components/Navbar.jsx` |
| Modify | `src/components/sections/Hero.jsx` |
| Create | `src/components/sections/GolpesWhatsApp.jsx` |
| Create | `src/components/sections/FakeNews.jsx` |
| Create | `src/components/sections/ConteudoIA.jsx` |
| Create | `src/components/sections/SegurancaCelular.jsx` |
| Create | `src/components/sections/OndeAjuda.jsx` |
| Modify | `src/App.jsx` |
| Modify | `src/__tests__/Navbar.test.jsx` |
| Modify | `src/__tests__/sections.test.jsx` |
| Delete | `src/components/sections/Problema.jsx` |
| Delete | `src/components/sections/RiscosSaude.jsx` |
| Delete | `src/components/sections/ComoDescartar.jsx` |
| Delete | `src/components/sections/Legislacao.jsx` |
| Delete | `src/components/sections/SobreProjeto.jsx` |

---

## Task 1: Update index.html

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Update the page title and description meta tag**

Replace the entire content of `index.html` with:

```html
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Dicas simples e práticas para se proteger na internet e no celular." />
    <title>Conectado com Segurança</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

- [ ] **Step 2: Commit**

```bash
git add index.html
git commit -m "feat: update page title to Conectado com Segurança"
```

---

## Task 2: Rewrite Navbar

**Files:**
- Modify: `src/__tests__/Navbar.test.jsx`
- Modify: `src/components/Navbar.jsx`

- [ ] **Step 1: Rewrite the test file with new expectations**

Replace all content of `src/__tests__/Navbar.test.jsx` with:

```jsx
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Navbar from '../components/Navbar'

describe('Navbar', () => {
  it('renders logo text', () => {
    render(<Navbar />)
    expect(screen.getByText('Conectado com Segurança')).toBeInTheDocument()
  })

  it('renders all 6 navigation links', () => {
    render(<Navbar />)
    expect(screen.getAllByText('Início').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Golpes no WhatsApp').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Fake News').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Conteúdo de IA').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Segurança no Celular').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Onde Buscar Ajuda').length).toBeGreaterThan(0)
  })

  it('mobile menu is hidden by default', () => {
    render(<Navbar />)
    const mobileMenu = screen.getByTestId('mobile-menu')
    expect(mobileMenu).toHaveClass('hidden')
  })

  it('clicking hamburger shows mobile menu', () => {
    render(<Navbar />)
    const toggleBtn = screen.getByLabelText('Toggle menu')
    fireEvent.click(toggleBtn)
    const mobileMenu = screen.getByTestId('mobile-menu')
    expect(mobileMenu).toHaveClass('block')
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test -- Navbar
```

Expected: FAIL — "Tecnologia e Saúde Ambiental" found, "Conectado com Segurança" not found.

- [ ] **Step 3: Rewrite Navbar.jsx**

Replace all content of `src/components/Navbar.jsx` with:

```jsx
import { useState } from 'react'
import { Menu, X, Shield } from 'lucide-react'

const navLinks = [
  { label: 'Início', id: 'inicio' },
  { label: 'Golpes no WhatsApp', id: 'golpes' },
  { label: 'Fake News', id: 'fakenews' },
  { label: 'Conteúdo de IA', id: 'ia' },
  { label: 'Segurança no Celular', id: 'celular' },
  { label: 'Onde Buscar Ajuda', id: 'ajuda' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav aria-label="Navegação principal" className="fixed top-0 z-50 w-full bg-blue-900/95 backdrop-blur-sm shadow-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-blue-300" />
            <span className="text-white font-semibold text-sm md:text-base">
              Conectado com Segurança
            </span>
          </div>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-blue-100 hover:text-blue-300 transition-colors text-sm font-medium"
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
        className={`md:hidden bg-blue-900 px-4 pb-4 ${menuOpen ? 'block' : 'hidden'}`}
      >
        {navLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => scrollTo(link.id)}
            className="block w-full text-left py-3 text-blue-100 hover:text-blue-300 transition-colors text-lg"
          >
            {link.label}
          </button>
        ))}
      </div>
    </nav>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm test -- Navbar
```

Expected: PASS — 4 tests passing.

- [ ] **Step 5: Commit**

```bash
git add src/__tests__/Navbar.test.jsx src/components/Navbar.jsx
git commit -m "feat: rewrite Navbar for Conectado com Segurança"
```

---

## Task 3: Rewrite Hero section

**Files:**
- Modify: `src/__tests__/sections.test.jsx`
- Modify: `src/components/sections/Hero.jsx`

- [ ] **Step 1: Replace the Hero describe block in sections.test.jsx**

Replace ALL content of `src/__tests__/sections.test.jsx` with (keep old sections for now, only Hero describe changes):

```jsx
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Hero from '../components/sections/Hero'
import Problema from '../components/sections/Problema'
import RiscosSaude from '../components/sections/RiscosSaude'
import ComoDescartar from '../components/sections/ComoDescartar'
import Legislacao from '../components/sections/Legislacao'
import SobreProjeto from '../components/sections/SobreProjeto'

describe('Hero', () => {
  it('has correct section id', () => {
    render(<Hero />)
    expect(document.getElementById('inicio')).toBeInTheDocument()
  })

  it('renders main title', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Conectado com Segurança')
  })

  it('renders subtitle', () => {
    render(<Hero />)
    expect(screen.getByText('Aprenda a se proteger na internet com dicas simples e práticas')).toBeInTheDocument()
  })

  it('renders CTA button', () => {
    render(<Hero />)
    expect(screen.getByRole('button', { name: /ver as dicas/i })).toBeInTheDocument()
  })
})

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

describe('RiscosSaude', () => {
  it('has correct section id', () => {
    render(<RiscosSaude />)
    expect(document.getElementById('riscos')).toBeInTheDocument()
  })
})

describe('ComoDescartar', () => {
  it('has correct section id', () => {
    render(<ComoDescartar />)
    expect(document.getElementById('descartar')).toBeInTheDocument()
  })
})

describe('Legislacao', () => {
  it('has correct section id', () => {
    render(<Legislacao />)
    expect(document.getElementById('legislacao')).toBeInTheDocument()
  })
})

describe('SobreProjeto', () => {
  it('has correct section id', () => {
    render(<SobreProjeto />)
    expect(document.getElementById('sobre')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run Hero tests to verify they fail**

```bash
npm test -- sections
```

Expected: Hero tests FAIL — heading says "Tecnologia e Saúde Ambiental", not "Conectado com Segurança". Old section tests still pass.

- [ ] **Step 3: Rewrite Hero.jsx**

Replace all content of `src/components/sections/Hero.jsx` with:

```jsx
import { Shield, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Hero() {
  const scrollToGolpes = () => {
    document.getElementById('golpes')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white px-4"
    >
      <div className="max-w-3xl mx-auto text-center">
        <div className="flex justify-center mb-6">
          <Shield className="h-20 w-20 text-blue-300" />
        </div>
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Conectado com Segurança
        </h1>
        <p className="text-xl md:text-2xl text-blue-200 mb-6">
          Aprenda a se proteger na internet com dicas simples e práticas
        </p>
        <p className="text-lg text-blue-100 mb-10 max-w-xl mx-auto leading-relaxed">
          Este site foi criado para ajudar você a usar o celular e a internet com mais segurança.
          Aqui você encontra dicas fáceis de entender, sem precisar saber de tecnologia.
        </p>
        <Button
          onClick={scrollToGolpes}
          size="lg"
          className="bg-blue-500 hover:bg-blue-400 text-white font-semibold px-8 py-4 text-lg w-full sm:w-auto"
        >
          Ver as dicas
          <ChevronDown className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Run tests to verify all pass**

```bash
npm test -- sections
```

Expected: All tests PASS.

- [ ] **Step 5: Commit**

```bash
git add src/__tests__/sections.test.jsx src/components/sections/Hero.jsx
git commit -m "feat: rewrite Hero section for digital security theme"
```

---

## Task 4: Create GolpesWhatsApp section

**Files:**
- Modify: `src/__tests__/sections.test.jsx`
- Create: `src/components/sections/GolpesWhatsApp.jsx`

- [ ] **Step 1: Replace the Problema describe block with GolpesWhatsApp in sections.test.jsx**

Replace ALL content of `src/__tests__/sections.test.jsx` with:

```jsx
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Hero from '../components/sections/Hero'
import GolpesWhatsApp from '../components/sections/GolpesWhatsApp'
import RiscosSaude from '../components/sections/RiscosSaude'
import ComoDescartar from '../components/sections/ComoDescartar'
import Legislacao from '../components/sections/Legislacao'
import SobreProjeto from '../components/sections/SobreProjeto'

describe('Hero', () => {
  it('has correct section id', () => {
    render(<Hero />)
    expect(document.getElementById('inicio')).toBeInTheDocument()
  })

  it('renders main title', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Conectado com Segurança')
  })

  it('renders subtitle', () => {
    render(<Hero />)
    expect(screen.getByText('Aprenda a se proteger na internet com dicas simples e práticas')).toBeInTheDocument()
  })

  it('renders CTA button', () => {
    render(<Hero />)
    expect(screen.getByRole('button', { name: /ver as dicas/i })).toBeInTheDocument()
  })
})

describe('GolpesWhatsApp', () => {
  it('has correct section id', () => {
    render(<GolpesWhatsApp />)
    expect(document.getElementById('golpes')).toBeInTheDocument()
  })

  it('renders 4 golpe cards', () => {
    render(<GolpesWhatsApp />)
    expect(screen.getByText('Falso prêmio ou sorteio')).toBeInTheDocument()
    expect(screen.getByText('Clonagem de número')).toBeInTheDocument()
    expect(screen.getByText('PIX urgente')).toBeInTheDocument()
    expect(screen.getByText('Falso funcionário de banco')).toBeInTheDocument()
  })

  it('reveals explanation when button is clicked', () => {
    render(<GolpesWhatsApp />)
    const btn = screen.getByRole('button', { name: /isso é golpe/i })
    fireEvent.click(btn)
    expect(screen.getByText(/sim, é golpe/i)).toBeInTheDocument()
  })
})

describe('RiscosSaude', () => {
  it('has correct section id', () => {
    render(<RiscosSaude />)
    expect(document.getElementById('riscos')).toBeInTheDocument()
  })
})

describe('ComoDescartar', () => {
  it('has correct section id', () => {
    render(<ComoDescartar />)
    expect(document.getElementById('descartar')).toBeInTheDocument()
  })
})

describe('Legislacao', () => {
  it('has correct section id', () => {
    render(<Legislacao />)
    expect(document.getElementById('legislacao')).toBeInTheDocument()
  })
})

describe('SobreProjeto', () => {
  it('has correct section id', () => {
    render(<SobreProjeto />)
    expect(document.getElementById('sobre')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run tests to verify GolpesWhatsApp tests fail**

```bash
npm test -- sections
```

Expected: FAIL — module `GolpesWhatsApp` not found. Other tests still pass (Hero, RiscosSaude, ComoDescartar, Legislacao, SobreProjeto sections still exist).

- [ ] **Step 3: Create GolpesWhatsApp.jsx**

Create `src/components/sections/GolpesWhatsApp.jsx` with:

```jsx
import { useState } from 'react'
import { AlertTriangle, MessageCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const golpes = [
  {
    title: 'Falso prêmio ou sorteio',
    desc: 'Mensagem dizendo que você ganhou um prêmio e precisa clicar em um link ou pagar uma taxa para receber.',
  },
  {
    title: 'Clonagem de número',
    desc: 'Alguém usa o seu número ou o de um conhecido para pedir dinheiro urgente para familiares.',
  },
  {
    title: 'PIX urgente',
    desc: 'Mensagem de um "parente" em apuros pedindo PIX imediato. Sempre ligue para confirmar.',
  },
  {
    title: 'Falso funcionário de banco',
    desc: 'Pessoa se passa por banco dizendo que sua conta foi bloqueada e pedindo seus dados ou senha.',
  },
]

export default function GolpesWhatsApp() {
  const [revelar, setRevelar] = useState(false)

  return (
    <section id="golpes" className="py-16 bg-white px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 border-l-4 border-amber-500 pl-4">
            Golpes pelo WhatsApp
          </h2>
          <p className="text-lg text-gray-600 mt-3 pl-5">
            Cuidado com mensagens que pedem urgência, dinheiro ou dados pessoais.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {golpes.map(({ title, desc }) => (
            <Card key={title} className="shadow-md border-l-4 border-amber-400">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="h-6 w-6 text-amber-500 shrink-0" />
                  <CardTitle className="text-xl">{title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-lg leading-relaxed">{desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-gray-100 rounded-2xl p-6 max-w-sm mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <MessageCircle className="h-5 w-5 text-green-600" />
            <span className="font-semibold text-gray-700">Exemplo de mensagem de golpe</span>
          </div>
          <div className="bg-green-500 text-white rounded-2xl rounded-tl-none px-4 py-3 text-base leading-relaxed mb-4">
            Parabéns! Você foi sorteado e ganhou R$ 5.000,00! Clique no link abaixo em até 2 horas para não perder o prêmio: bit.ly/premi0-falso
          </div>
          <Button
            onClick={() => setRevelar(!revelar)}
            className="w-full bg-amber-500 hover:bg-amber-400 text-white font-semibold py-3 text-lg"
          >
            {revelar ? 'Fechar explicação' : 'Isso é golpe? Descubra'}
          </Button>
          {revelar && (
            <div className="mt-4 bg-red-50 border border-red-200 rounded-xl p-4 text-base text-red-800 leading-relaxed">
              <strong>Sim, é golpe!</strong> Nenhuma empresa séria sorteia prêmios por WhatsApp. Links encurtados (bit.ly) são usados para esconder sites falsos. Nunca clique. Delete a mensagem.
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Run tests to verify all pass**

```bash
npm test -- sections
```

Expected: All tests PASS.

- [ ] **Step 5: Commit**

```bash
git add src/__tests__/sections.test.jsx src/components/sections/GolpesWhatsApp.jsx
git commit -m "feat: create GolpesWhatsApp section with interactive reveal"
```

---

## Task 5: Create FakeNews section

**Files:**
- Modify: `src/__tests__/sections.test.jsx`
- Create: `src/components/sections/FakeNews.jsx`

- [ ] **Step 1: Replace the RiscosSaude describe block with FakeNews in sections.test.jsx**

Replace ALL content of `src/__tests__/sections.test.jsx` with:

```jsx
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Hero from '../components/sections/Hero'
import GolpesWhatsApp from '../components/sections/GolpesWhatsApp'
import FakeNews from '../components/sections/FakeNews'
import ComoDescartar from '../components/sections/ComoDescartar'
import Legislacao from '../components/sections/Legislacao'
import SobreProjeto from '../components/sections/SobreProjeto'

describe('Hero', () => {
  it('has correct section id', () => {
    render(<Hero />)
    expect(document.getElementById('inicio')).toBeInTheDocument()
  })

  it('renders main title', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Conectado com Segurança')
  })

  it('renders subtitle', () => {
    render(<Hero />)
    expect(screen.getByText('Aprenda a se proteger na internet com dicas simples e práticas')).toBeInTheDocument()
  })

  it('renders CTA button', () => {
    render(<Hero />)
    expect(screen.getByRole('button', { name: /ver as dicas/i })).toBeInTheDocument()
  })
})

describe('GolpesWhatsApp', () => {
  it('has correct section id', () => {
    render(<GolpesWhatsApp />)
    expect(document.getElementById('golpes')).toBeInTheDocument()
  })

  it('renders 4 golpe cards', () => {
    render(<GolpesWhatsApp />)
    expect(screen.getByText('Falso prêmio ou sorteio')).toBeInTheDocument()
    expect(screen.getByText('Clonagem de número')).toBeInTheDocument()
    expect(screen.getByText('PIX urgente')).toBeInTheDocument()
    expect(screen.getByText('Falso funcionário de banco')).toBeInTheDocument()
  })

  it('reveals explanation when button is clicked', () => {
    render(<GolpesWhatsApp />)
    const btn = screen.getByRole('button', { name: /isso é golpe/i })
    fireEvent.click(btn)
    expect(screen.getByText(/sim, é golpe/i)).toBeInTheDocument()
  })
})

describe('FakeNews', () => {
  it('has correct section id', () => {
    render(<FakeNews />)
    expect(document.getElementById('fakenews')).toBeInTheDocument()
  })

  it('renders 3 quiz headlines', () => {
    render(<FakeNews />)
    expect(screen.getByText(/beber água quente/i)).toBeInTheDocument()
    expect(screen.getByText(/pix noturno/i)).toBeInTheDocument()
    expect(screen.getByText(/nova lei obriga whatsapp/i)).toBeInTheDocument()
  })

  it('reveals answer when first headline is clicked', () => {
    render(<FakeNews />)
    const botoes = screen.getAllByRole('button')
    fireEvent.click(botoes[0])
    expect(screen.getByText(/falsa\. a oms nunca disse isso/i)).toBeInTheDocument()
  })
})

describe('ComoDescartar', () => {
  it('has correct section id', () => {
    render(<ComoDescartar />)
    expect(document.getElementById('descartar')).toBeInTheDocument()
  })
})

describe('Legislacao', () => {
  it('has correct section id', () => {
    render(<Legislacao />)
    expect(document.getElementById('legislacao')).toBeInTheDocument()
  })
})

describe('SobreProjeto', () => {
  it('has correct section id', () => {
    render(<SobreProjeto />)
    expect(document.getElementById('sobre')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run tests to verify FakeNews tests fail**

```bash
npm test -- sections
```

Expected: FAIL — module `FakeNews` not found.

- [ ] **Step 3: Create FakeNews.jsx**

Create `src/components/sections/FakeNews.jsx` with:

```jsx
import { useState } from 'react'
import { HelpCircle, CheckCircle, XCircle } from 'lucide-react'

const manchetes = [
  {
    texto: '"Beber água quente com limão cura covid em 24 horas, diz OMS"',
    falsa: true,
    explicacao: 'Falsa. A OMS nunca disse isso. É um boato que circula desde 2020 para enganar pessoas.',
  },
  {
    texto: '"Banco Central lança PIX noturno com limite de R$ 1.000 entre 20h e 6h"',
    falsa: false,
    explicacao: 'Verdadeira. O Banco Central criou o PIX noturno em 2021 por questões de segurança.',
  },
  {
    texto: '"Nova lei obriga WhatsApp a cobrar R$ 9,90 por mês a partir de janeiro"',
    falsa: true,
    explicacao: 'Falsa. WhatsApp é gratuito e não há nenhuma lei desse tipo. Esse boato circula há anos.',
  },
]

export default function FakeNews() {
  const [revelados, setRevelados] = useState([])

  const revelar = (index) => {
    if (!revelados.includes(index)) {
      setRevelados([...revelados, index])
    }
  }

  return (
    <section id="fakenews" className="py-16 bg-blue-50 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 border-l-4 border-blue-500 pl-4">
            Como identificar Fake News
          </h2>
          <p className="text-lg text-gray-600 mt-3 pl-5">
            Nem tudo que aparece no celular é verdade. Clique em cada manchete para descobrir.
          </p>
        </div>

        <div className="space-y-4 mb-10">
          {manchetes.map((item, index) => (
            <div key={index}>
              <button
                onClick={() => revelar(index)}
                className="w-full text-left bg-white rounded-xl shadow p-5 text-lg font-medium text-gray-800 hover:bg-blue-50 transition-colors border border-gray-200 min-h-[56px] flex items-center gap-3"
              >
                <HelpCircle className="h-6 w-6 text-blue-400 shrink-0" />
                {item.texto}
              </button>
              {revelados.includes(index) && (
                <div className={`mt-2 rounded-xl p-4 flex gap-3 items-start text-base leading-relaxed ${item.falsa ? 'bg-red-50 text-red-800 border border-red-200' : 'bg-green-50 text-green-800 border border-green-200'}`}>
                  {item.falsa
                    ? <XCircle className="h-5 w-5 mt-0.5 shrink-0 text-red-500" />
                    : <CheckCircle className="h-5 w-5 mt-0.5 shrink-0 text-green-500" />
                  }
                  {item.explicacao}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Antes de compartilhar, pergunte-se:</h3>
          <ul className="space-y-3 text-lg text-gray-700">
            <li className="flex gap-2 items-start"><span className="text-blue-500 font-bold">1.</span> Quem publicou essa notícia? É um site conhecido?</li>
            <li className="flex gap-2 items-start"><span className="text-blue-500 font-bold">2.</span> Pesquisei no Google para ver se outros confirmam?</li>
            <li className="flex gap-2 items-start"><span className="text-blue-500 font-bold">3.</span> A notícia tem data? Pode ser antiga e fora de contexto.</li>
            <li className="flex gap-2 items-start"><span className="text-blue-500 font-bold">4.</span> A notícia pede urgência ou usa palavras em maiúsculas? Isso é sinal de alarme.</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Run tests to verify all pass**

```bash
npm test -- sections
```

Expected: All tests PASS.

- [ ] **Step 5: Commit**

```bash
git add src/__tests__/sections.test.jsx src/components/sections/FakeNews.jsx
git commit -m "feat: create FakeNews section with clickable quiz"
```

---

## Task 6: Create ConteudoIA section

**Files:**
- Modify: `src/__tests__/sections.test.jsx`
- Create: `src/components/sections/ConteudoIA.jsx`

- [ ] **Step 1: Replace ComoDescartar describe block with ConteudoIA in sections.test.jsx**

Replace ALL content of `src/__tests__/sections.test.jsx` with:

```jsx
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Hero from '../components/sections/Hero'
import GolpesWhatsApp from '../components/sections/GolpesWhatsApp'
import FakeNews from '../components/sections/FakeNews'
import ConteudoIA from '../components/sections/ConteudoIA'
import Legislacao from '../components/sections/Legislacao'
import SobreProjeto from '../components/sections/SobreProjeto'

describe('Hero', () => {
  it('has correct section id', () => {
    render(<Hero />)
    expect(document.getElementById('inicio')).toBeInTheDocument()
  })

  it('renders main title', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Conectado com Segurança')
  })

  it('renders subtitle', () => {
    render(<Hero />)
    expect(screen.getByText('Aprenda a se proteger na internet com dicas simples e práticas')).toBeInTheDocument()
  })

  it('renders CTA button', () => {
    render(<Hero />)
    expect(screen.getByRole('button', { name: /ver as dicas/i })).toBeInTheDocument()
  })
})

describe('GolpesWhatsApp', () => {
  it('has correct section id', () => {
    render(<GolpesWhatsApp />)
    expect(document.getElementById('golpes')).toBeInTheDocument()
  })

  it('renders 4 golpe cards', () => {
    render(<GolpesWhatsApp />)
    expect(screen.getByText('Falso prêmio ou sorteio')).toBeInTheDocument()
    expect(screen.getByText('Clonagem de número')).toBeInTheDocument()
    expect(screen.getByText('PIX urgente')).toBeInTheDocument()
    expect(screen.getByText('Falso funcionário de banco')).toBeInTheDocument()
  })

  it('reveals explanation when button is clicked', () => {
    render(<GolpesWhatsApp />)
    const btn = screen.getByRole('button', { name: /isso é golpe/i })
    fireEvent.click(btn)
    expect(screen.getByText(/sim, é golpe/i)).toBeInTheDocument()
  })
})

describe('FakeNews', () => {
  it('has correct section id', () => {
    render(<FakeNews />)
    expect(document.getElementById('fakenews')).toBeInTheDocument()
  })

  it('renders 3 quiz headlines', () => {
    render(<FakeNews />)
    expect(screen.getByText(/beber água quente/i)).toBeInTheDocument()
    expect(screen.getByText(/pix noturno/i)).toBeInTheDocument()
    expect(screen.getByText(/nova lei obriga whatsapp/i)).toBeInTheDocument()
  })

  it('reveals answer when first headline is clicked', () => {
    render(<FakeNews />)
    const botoes = screen.getAllByRole('button')
    fireEvent.click(botoes[0])
    expect(screen.getByText(/falsa\. a oms nunca disse isso/i)).toBeInTheDocument()
  })
})

describe('ConteudoIA', () => {
  it('has correct section id', () => {
    render(<ConteudoIA />)
    expect(document.getElementById('ia')).toBeInTheDocument()
  })

  it('renders 3 alert categories', () => {
    render(<ConteudoIA />)
    expect(screen.getByText('Fotos falsas')).toBeInTheDocument()
    expect(screen.getByText('Vídeos falsos (deepfake)')).toBeInTheDocument()
    expect(screen.getByText('Áudios falsos')).toBeInTheDocument()
  })
})

describe('Legislacao', () => {
  it('has correct section id', () => {
    render(<Legislacao />)
    expect(document.getElementById('legislacao')).toBeInTheDocument()
  })
})

describe('SobreProjeto', () => {
  it('has correct section id', () => {
    render(<SobreProjeto />)
    expect(document.getElementById('sobre')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run tests to verify ConteudoIA tests fail**

```bash
npm test -- sections
```

Expected: FAIL — module `ConteudoIA` not found.

- [ ] **Step 3: Create ConteudoIA.jsx**

Create `src/components/sections/ConteudoIA.jsx` with:

```jsx
import { AlertTriangle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const alertas = [
  {
    tipo: 'Fotos falsas',
    sinais: [
      'Dedos com quantidade errada ou formato estranho',
      'Fundo desfocado ou com objetos distorcidos',
      'Expressão facial que parece "perfeita demais"',
      'Texto na imagem com letras embaralhadas',
    ],
  },
  {
    tipo: 'Vídeos falsos (deepfake)',
    sinais: [
      'Olhos que piscam de forma estranha ou não piscam',
      'Boca que não combina com o que está sendo dito',
      'Pele com aparência de plástico ou muito lisa',
      'Orelhas, cabelo ou pescoço com bordas borradas',
    ],
  },
  {
    tipo: 'Áudios falsos',
    sinais: [
      'Voz com som metálico ou robótico',
      'Pausas em lugares estranhos no meio da frase',
      'Tom de voz que não muda mesmo em partes emocionantes',
      'Ruídos de fundo que entram e saem de forma brusca',
    ],
  },
]

export default function ConteudoIA() {
  return (
    <section id="ia" className="py-16 bg-white px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 border-l-4 border-amber-500 pl-4">
            Conteúdo criado por computador
          </h2>
          <p className="text-lg text-gray-600 mt-3 pl-5">
            Computadores já conseguem criar fotos, vídeos e vozes falsas muito convincentes. Saiba como identificar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {alertas.map(({ tipo, sinais }) => (
            <Card key={tipo} className="shadow-md">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-6 w-6 text-amber-500" />
                  <CardTitle className="text-xl">{tipo}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {sinais.map((sinal) => (
                    <li key={sinal} className="flex gap-2 items-start text-base text-gray-700 leading-relaxed">
                      <span className="text-amber-500 font-bold mt-0.5">•</span>
                      {sinal}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Run tests to verify all pass**

```bash
npm test -- sections
```

Expected: All tests PASS.

- [ ] **Step 5: Commit**

```bash
git add src/__tests__/sections.test.jsx src/components/sections/ConteudoIA.jsx
git commit -m "feat: create ConteudoIA section with deepfake alert checklists"
```

---

## Task 7: Create SegurancaCelular section

**Files:**
- Modify: `src/__tests__/sections.test.jsx`
- Create: `src/components/sections/SegurancaCelular.jsx`

- [ ] **Step 1: Replace Legislacao describe block with SegurancaCelular in sections.test.jsx**

Replace ALL content of `src/__tests__/sections.test.jsx` with:

```jsx
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Hero from '../components/sections/Hero'
import GolpesWhatsApp from '../components/sections/GolpesWhatsApp'
import FakeNews from '../components/sections/FakeNews'
import ConteudoIA from '../components/sections/ConteudoIA'
import SegurancaCelular from '../components/sections/SegurancaCelular'
import SobreProjeto from '../components/sections/SobreProjeto'

describe('Hero', () => {
  it('has correct section id', () => {
    render(<Hero />)
    expect(document.getElementById('inicio')).toBeInTheDocument()
  })

  it('renders main title', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Conectado com Segurança')
  })

  it('renders subtitle', () => {
    render(<Hero />)
    expect(screen.getByText('Aprenda a se proteger na internet com dicas simples e práticas')).toBeInTheDocument()
  })

  it('renders CTA button', () => {
    render(<Hero />)
    expect(screen.getByRole('button', { name: /ver as dicas/i })).toBeInTheDocument()
  })
})

describe('GolpesWhatsApp', () => {
  it('has correct section id', () => {
    render(<GolpesWhatsApp />)
    expect(document.getElementById('golpes')).toBeInTheDocument()
  })

  it('renders 4 golpe cards', () => {
    render(<GolpesWhatsApp />)
    expect(screen.getByText('Falso prêmio ou sorteio')).toBeInTheDocument()
    expect(screen.getByText('Clonagem de número')).toBeInTheDocument()
    expect(screen.getByText('PIX urgente')).toBeInTheDocument()
    expect(screen.getByText('Falso funcionário de banco')).toBeInTheDocument()
  })

  it('reveals explanation when button is clicked', () => {
    render(<GolpesWhatsApp />)
    const btn = screen.getByRole('button', { name: /isso é golpe/i })
    fireEvent.click(btn)
    expect(screen.getByText(/sim, é golpe/i)).toBeInTheDocument()
  })
})

describe('FakeNews', () => {
  it('has correct section id', () => {
    render(<FakeNews />)
    expect(document.getElementById('fakenews')).toBeInTheDocument()
  })

  it('renders 3 quiz headlines', () => {
    render(<FakeNews />)
    expect(screen.getByText(/beber água quente/i)).toBeInTheDocument()
    expect(screen.getByText(/pix noturno/i)).toBeInTheDocument()
    expect(screen.getByText(/nova lei obriga whatsapp/i)).toBeInTheDocument()
  })

  it('reveals answer when first headline is clicked', () => {
    render(<FakeNews />)
    const botoes = screen.getAllByRole('button')
    fireEvent.click(botoes[0])
    expect(screen.getByText(/falsa\. a oms nunca disse isso/i)).toBeInTheDocument()
  })
})

describe('ConteudoIA', () => {
  it('has correct section id', () => {
    render(<ConteudoIA />)
    expect(document.getElementById('ia')).toBeInTheDocument()
  })

  it('renders 3 alert categories', () => {
    render(<ConteudoIA />)
    expect(screen.getByText('Fotos falsas')).toBeInTheDocument()
    expect(screen.getByText('Vídeos falsos (deepfake)')).toBeInTheDocument()
    expect(screen.getByText('Áudios falsos')).toBeInTheDocument()
  })
})

describe('SegurancaCelular', () => {
  it('has correct section id', () => {
    render(<SegurancaCelular />)
    expect(document.getElementById('celular')).toBeInTheDocument()
  })

  it('renders 8 checklist items', () => {
    render(<SegurancaCelular />)
    expect(screen.getAllByRole('button').length).toBe(8)
  })

  it('shows congrats message when all items are checked', () => {
    render(<SegurancaCelular />)
    const items = screen.getAllByRole('button')
    items.forEach(item => fireEvent.click(item))
    expect(screen.getByText(/parabéns/i)).toBeInTheDocument()
  })
})

describe('SobreProjeto', () => {
  it('has correct section id', () => {
    render(<SobreProjeto />)
    expect(document.getElementById('sobre')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run tests to verify SegurancaCelular tests fail**

```bash
npm test -- sections
```

Expected: FAIL — module `SegurancaCelular` not found.

- [ ] **Step 3: Create SegurancaCelular.jsx**

Create `src/components/sections/SegurancaCelular.jsx` with:

```jsx
import { useState } from 'react'
import { CheckSquare, Square, Smartphone, Key } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const checklistItems = [
  'Tenho bloqueio de tela ativado (senha, PIN ou digital)',
  'Uso senhas diferentes para apps importantes (banco, e-mail)',
  'Não clico em links que chegam por mensagem de desconhecidos',
  'Só instalo aplicativos da loja oficial (Google Play ou App Store)',
  'Meu celular tem as atualizações de segurança em dia',
  'Não uso Wi-Fi público para acessar banco ou fazer pagamentos',
  'Tenho um e-mail de recuperação cadastrado no celular',
  'Não compartilho minha senha com ninguém, nem com família',
]

export default function SegurancaCelular() {
  const [marcados, setMarcados] = useState([])

  const toggleItem = (index) => {
    setMarcados((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    )
  }

  const todos = marcados.length === checklistItems.length

  return (
    <section id="celular" className="py-16 bg-blue-50 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 border-l-4 border-blue-500 pl-4">
            Segurança no celular
          </h2>
          <p className="text-lg text-gray-600 mt-3 pl-5">
            Pequenos hábitos protegem seus dados e seu dinheiro. Marque os que você já faz:
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 mb-8">
          <ul className="space-y-3">
            {checklistItems.map((item, index) => (
              <li key={index}>
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full flex items-center gap-3 text-left text-lg text-gray-800 py-2 hover:text-blue-700 transition-colors min-h-[48px]"
                >
                  {marcados.includes(index)
                    ? <CheckSquare className="h-6 w-6 text-blue-500 shrink-0" />
                    : <Square className="h-6 w-6 text-gray-400 shrink-0" />
                  }
                  {item}
                </button>
              </li>
            ))}
          </ul>
          {todos && (
            <div className="mt-6 bg-green-50 border border-green-300 rounded-xl p-4 text-green-800 text-lg font-semibold text-center">
              Parabéns! Você já adota todos os hábitos de segurança!
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="shadow-md">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Key className="h-6 w-6 text-blue-500" />
                <CardTitle className="text-xl">Gerenciadores de senha</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-base text-gray-700 leading-relaxed">
                Aplicativos como Google Password Manager (gratuito, já vem no Android) guardam suas senhas com segurança. Você só precisa lembrar de uma senha principal.
              </p>
            </CardContent>
          </Card>
          <Card className="shadow-md">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Smartphone className="h-6 w-6 text-blue-500" />
                <CardTitle className="text-xl">Como identificar apps falsos</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-base text-gray-700 leading-relaxed">
                Antes de instalar, veja a quantidade de avaliações e a nota do app. Apps falsos têm poucas avaliações e comentários suspeitos. Sempre verifique o nome do desenvolvedor.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Run tests to verify all pass**

```bash
npm test -- sections
```

Expected: All tests PASS.

- [ ] **Step 5: Commit**

```bash
git add src/__tests__/sections.test.jsx src/components/sections/SegurancaCelular.jsx
git commit -m "feat: create SegurancaCelular section with interactive checklist"
```

---

## Task 8: Create OndeAjuda section

**Files:**
- Modify: `src/__tests__/sections.test.jsx`
- Create: `src/components/sections/OndeAjuda.jsx`

- [ ] **Step 1: Replace SobreProjeto describe block with OndeAjuda — final state of sections.test.jsx**

Replace ALL content of `src/__tests__/sections.test.jsx` with:

```jsx
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Hero from '../components/sections/Hero'
import GolpesWhatsApp from '../components/sections/GolpesWhatsApp'
import FakeNews from '../components/sections/FakeNews'
import ConteudoIA from '../components/sections/ConteudoIA'
import SegurancaCelular from '../components/sections/SegurancaCelular'
import OndeAjuda from '../components/sections/OndeAjuda'

describe('Hero', () => {
  it('has correct section id', () => {
    render(<Hero />)
    expect(document.getElementById('inicio')).toBeInTheDocument()
  })

  it('renders main title', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Conectado com Segurança')
  })

  it('renders subtitle', () => {
    render(<Hero />)
    expect(screen.getByText('Aprenda a se proteger na internet com dicas simples e práticas')).toBeInTheDocument()
  })

  it('renders CTA button', () => {
    render(<Hero />)
    expect(screen.getByRole('button', { name: /ver as dicas/i })).toBeInTheDocument()
  })
})

describe('GolpesWhatsApp', () => {
  it('has correct section id', () => {
    render(<GolpesWhatsApp />)
    expect(document.getElementById('golpes')).toBeInTheDocument()
  })

  it('renders 4 golpe cards', () => {
    render(<GolpesWhatsApp />)
    expect(screen.getByText('Falso prêmio ou sorteio')).toBeInTheDocument()
    expect(screen.getByText('Clonagem de número')).toBeInTheDocument()
    expect(screen.getByText('PIX urgente')).toBeInTheDocument()
    expect(screen.getByText('Falso funcionário de banco')).toBeInTheDocument()
  })

  it('reveals explanation when button is clicked', () => {
    render(<GolpesWhatsApp />)
    const btn = screen.getByRole('button', { name: /isso é golpe/i })
    fireEvent.click(btn)
    expect(screen.getByText(/sim, é golpe/i)).toBeInTheDocument()
  })
})

describe('FakeNews', () => {
  it('has correct section id', () => {
    render(<FakeNews />)
    expect(document.getElementById('fakenews')).toBeInTheDocument()
  })

  it('renders 3 quiz headlines', () => {
    render(<FakeNews />)
    expect(screen.getByText(/beber água quente/i)).toBeInTheDocument()
    expect(screen.getByText(/pix noturno/i)).toBeInTheDocument()
    expect(screen.getByText(/nova lei obriga whatsapp/i)).toBeInTheDocument()
  })

  it('reveals answer when first headline is clicked', () => {
    render(<FakeNews />)
    const botoes = screen.getAllByRole('button')
    fireEvent.click(botoes[0])
    expect(screen.getByText(/falsa\. a oms nunca disse isso/i)).toBeInTheDocument()
  })
})

describe('ConteudoIA', () => {
  it('has correct section id', () => {
    render(<ConteudoIA />)
    expect(document.getElementById('ia')).toBeInTheDocument()
  })

  it('renders 3 alert categories', () => {
    render(<ConteudoIA />)
    expect(screen.getByText('Fotos falsas')).toBeInTheDocument()
    expect(screen.getByText('Vídeos falsos (deepfake)')).toBeInTheDocument()
    expect(screen.getByText('Áudios falsos')).toBeInTheDocument()
  })
})

describe('SegurancaCelular', () => {
  it('has correct section id', () => {
    render(<SegurancaCelular />)
    expect(document.getElementById('celular')).toBeInTheDocument()
  })

  it('renders 8 checklist items', () => {
    render(<SegurancaCelular />)
    expect(screen.getAllByRole('button').length).toBe(8)
  })

  it('shows congrats message when all items are checked', () => {
    render(<SegurancaCelular />)
    const items = screen.getAllByRole('button')
    items.forEach(item => fireEvent.click(item))
    expect(screen.getByText(/parabéns/i)).toBeInTheDocument()
  })
})

describe('OndeAjuda', () => {
  it('has correct section id', () => {
    render(<OndeAjuda />)
    expect(document.getElementById('ajuda')).toBeInTheDocument()
  })

  it('renders SaferNet card', () => {
    render(<OndeAjuda />)
    expect(screen.getByText('SaferNet Brasil')).toBeInTheDocument()
    expect(screen.getByText(/0800 061 8031/)).toBeInTheDocument()
  })

  it('renders emergency contacts', () => {
    render(<OndeAjuda />)
    expect(screen.getByText(/151/)).toBeInTheDocument()
    expect(screen.getByText(/145/)).toBeInTheDocument()
  })

  it('renders footer copyright', () => {
    render(<OndeAjuda />)
    expect(screen.getByText(/Conectado com Segurança/)).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run tests to verify OndeAjuda tests fail**

```bash
npm test -- sections
```

Expected: FAIL — module `OndeAjuda` not found.

- [ ] **Step 3: Create OndeAjuda.jsx**

Create `src/components/sections/OndeAjuda.jsx` with:

```jsx
import { Phone, Globe, Shield } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const recursos = [
  {
    icon: Shield,
    nome: 'SaferNet Brasil',
    desc: 'Denúncias de crimes na internet: pornografia infantil, racismo, golpes e mais.',
    contato: '0800 061 8031',
    site: 'safernet.org.br',
  },
  {
    icon: Shield,
    nome: 'Delegacia de Crimes Cibernéticos',
    desc: 'Se você caiu em um golpe, pode registrar boletim de ocorrência online ou na delegacia mais próxima.',
    contato: 'Veja o site da Polícia Civil do seu estado',
    site: null,
  },
  {
    icon: Phone,
    nome: 'Procon',
    desc: 'Problemas com cobranças indevidas, fraudes de consumo ou contratos suspeitos.',
    contato: '151',
    site: null,
  },
  {
    icon: Phone,
    nome: 'Banco Central',
    desc: 'Golpes financeiros, PIX fraudulento ou problemas com instituições financeiras.',
    contato: '145',
    site: null,
  },
  {
    icon: Globe,
    nome: 'Central de Atendimento ao Cidadão',
    desc: 'Serviços municipais de apoio e orientação geral para a população.',
    contato: '156',
    site: null,
  },
]

export default function OndeAjuda() {
  return (
    <section id="ajuda" className="py-16 bg-blue-900 text-white px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Onde buscar ajuda</h2>
          <p className="text-lg text-blue-200">
            Se você caiu em um golpe ou tem dúvidas, procure ajuda. Você não está sozinho.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {recursos.map(({ icon: Icon, nome, desc, contato, site }) => (
            <Card key={nome} className="bg-blue-800 border-blue-700 text-white shadow-md">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <Icon className="h-6 w-6 text-blue-300 shrink-0" />
                  <CardTitle className="text-xl text-white">{nome}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-base text-blue-100 leading-relaxed">{desc}</p>
                <p className="text-base font-semibold text-blue-300">📞 {contato}</p>
                {site && (
                  <p className="text-base text-blue-300">🌐 {site}</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="border-t border-blue-700 mt-12 pt-6 text-center">
          <p className="text-blue-400 text-base">© {new Date().getFullYear()} Conectado com Segurança</p>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Run tests to verify all pass**

```bash
npm test -- sections
```

Expected: All tests PASS — 20 tests across all 6 section describes.

- [ ] **Step 5: Commit**

```bash
git add src/__tests__/sections.test.jsx src/components/sections/OndeAjuda.jsx
git commit -m "feat: create OndeAjuda section with real help resources"
```

---

## Task 9: Wire App.jsx and delete old section files

**Files:**
- Modify: `src/App.jsx`
- Delete: `src/components/sections/Problema.jsx`
- Delete: `src/components/sections/RiscosSaude.jsx`
- Delete: `src/components/sections/ComoDescartar.jsx`
- Delete: `src/components/sections/Legislacao.jsx`
- Delete: `src/components/sections/SobreProjeto.jsx`

- [ ] **Step 1: Rewrite App.jsx with new imports**

Replace all content of `src/App.jsx` with:

```jsx
import Navbar from './components/Navbar'
import Hero from './components/sections/Hero'
import GolpesWhatsApp from './components/sections/GolpesWhatsApp'
import FakeNews from './components/sections/FakeNews'
import ConteudoIA from './components/sections/ConteudoIA'
import SegurancaCelular from './components/sections/SegurancaCelular'
import OndeAjuda from './components/sections/OndeAjuda'

export default function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <main className="pt-16">
        <Hero />
        <GolpesWhatsApp />
        <FakeNews />
        <ConteudoIA />
        <SegurancaCelular />
        <OndeAjuda />
      </main>
    </div>
  )
}
```

- [ ] **Step 2: Delete the five old section files via git (removes from disk and stages deletion)**

```bash
git rm src/components/sections/Problema.jsx src/components/sections/RiscosSaude.jsx src/components/sections/ComoDescartar.jsx src/components/sections/Legislacao.jsx src/components/sections/SobreProjeto.jsx
```

Expected output: `rm 'src/components/sections/Problema.jsx'` (repeated for each file).

- [ ] **Step 3: Run the full test suite to confirm everything passes**

```bash
npm test
```

Expected: All tests PASS — Navbar (4) + sections (20) = 24 tests total.

- [ ] **Step 4: Commit**

```bash
git add src/App.jsx
git commit -m "feat: wire up all new sections in App, remove old environmental sections"
```
