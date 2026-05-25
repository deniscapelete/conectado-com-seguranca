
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
