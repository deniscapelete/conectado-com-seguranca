import { Trash2, Truck, Flame } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const cards = [
  {
    icon: Trash2,
    iconColor: 'text-red-500',
    title: 'O que é o descarte irregular',
    text: 'O descarte irregular ocorre quando resíduos volumosos como móveis velhos, eletrodomésticos quebrados e entulho de construção são abandonados em calçadas, terrenos baldios ou vias públicas, fora dos pontos de coleta autorizados.',
  },
  {
    icon: Truck,
    iconColor: 'text-yellow-600',
    title: 'Por que a coleta pública não recolhe',
    text: 'O serviço de coleta urbana convencional é dimensionado para resíduos domésticos de pequeno volume. Itens volumosos exigem veículos e logística especiais, sendo excluídos da coleta regular — responsabilidade que recai sobre o próprio gerador.',
  },
  {
    icon: Flame,
    iconColor: 'text-orange-500',
    title: 'Riscos da queima irregular',
    text: 'A queima de resíduos sólidos libera monóxido de carbono, dioxinas e furanos — compostos altamente tóxicos. Essa prática ilegal causa doenças respiratórias, agrava condições crônicas e contamina o ar de toda a vizinhança.',
  },
]

export default function Problema() {
  return (
    <section id="problema" className="py-20 bg-gray-50 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 border-l-4 border-green-600 pl-4">
            O Problema
          </h2>
          <p className="text-gray-600 mt-3 pl-5">
            Entenda as causas e consequências do descarte irregular de resíduos volumosos.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map(({ icon: Icon, iconColor, title, text }) => (
            <Card key={title} className="shadow-md hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Icon className={`h-8 w-8 ${iconColor}`} />
                  <CardTitle className="text-lg">{title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm leading-relaxed">{text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
