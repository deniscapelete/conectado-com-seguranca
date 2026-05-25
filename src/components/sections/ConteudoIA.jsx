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
