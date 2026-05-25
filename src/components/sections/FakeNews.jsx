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
