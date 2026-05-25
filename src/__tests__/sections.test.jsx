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
