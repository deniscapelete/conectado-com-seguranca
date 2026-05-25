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
