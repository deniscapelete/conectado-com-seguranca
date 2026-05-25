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
