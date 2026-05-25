import { MapPin, Sofa, Zap, Hammer, Recycle, CheckCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const materiais = [
  { icon: Sofa, label: 'Móveis e Utensílios', color: 'text-amber-600' },
  { icon: Zap, label: 'Eletrodomésticos e Eletrônicos', color: 'text-yellow-500' },
  { icon: Hammer, label: 'Entulho de Construção', color: 'text-gray-500' },
  { icon: Recycle, label: 'Materiais Recicláveis em Geral', color: 'text-green-600' },
]

const orientacoes = [
  'Desmonte móveis grandes antes de levar ao ecoponto para facilitar o transporte.',
  'Remova pilhas e baterias de eletrodomésticos antes do descarte — esses itens têm pontos específicos.',
  'Eletrodomésticos com gás (geladeiras, ar-condicionado) devem ser entregues a técnicos credenciados.',
  'Para volumes muito grandes, verifique se o município oferece serviço de coleta agendada.',
  'Nunca abandone resíduos na calçada ou em terrenos baldios — isso é crime ambiental.',
]

export default function ComoDescartar() {
  return (
    <section id="descartar" className="py-20 bg-white px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 border-l-4 border-green-600 pl-4">
            Como Descartar Corretamente
          </h2>
          <p className="text-gray-600 mt-3 pl-5">
            Existem formas seguras, gratuitas e legais de descartar seus resíduos volumosos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <Card className="shadow-md">
            <CardHeader>
              <div className="flex items-center gap-3">
                <MapPin className="h-7 w-7 text-green-600" />
                <CardTitle>O que são Ecopontos?</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">
                Ecopontos são locais públicos gratuitos destinados ao descarte de resíduos volumosos,
                recicláveis e de construção civil. Funcionam como pontos de entrega voluntária, sem
                necessidade de agendamento na maioria dos municípios.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Para localizar o ecoponto mais próximo, acesse o site ou aplicativo da prefeitura do
                seu município ou consulte a Secretaria de Meio Ambiente local.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardHeader>
              <CardTitle>Materiais Aceitos nos Ecopontos</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {materiais.map(({ icon: Icon, label, color }) => (
                  <li key={label} className="flex items-center gap-3">
                    <Icon className={`h-6 w-6 ${color} shrink-0`} />
                    <span className="text-gray-700 text-sm">{label}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="bg-green-50 rounded-xl p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Orientações para Móveis e Eletrodomésticos
          </h3>
          <ul className="space-y-3">
            {orientacoes.map((o) => (
              <li key={o} className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                <span className="text-gray-700 text-sm">{o}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
