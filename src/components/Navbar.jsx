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
    <nav aria-label="Navegação principal" className="fixed top-0 z-50 w-full bg-green-900/95 backdrop-blur-sm shadow-lg">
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
