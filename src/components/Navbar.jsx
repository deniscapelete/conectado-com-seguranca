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
