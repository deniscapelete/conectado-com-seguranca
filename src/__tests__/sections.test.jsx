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
