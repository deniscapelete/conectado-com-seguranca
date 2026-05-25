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
