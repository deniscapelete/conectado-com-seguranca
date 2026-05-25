import { AlertTriangle, Baby, Users, Wind, BarChart2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'

const doencas = [
  'Asma e bronquite crônica',
  'Irritação ocular e das vias aéreas superiores',
  'Doenças cardiovasculares',
  'Pneumonia e infecções respiratórias',
  'Risco aumentado de câncer de pulmão a longo prazo',
]

const gruposVulneraveis = [
  {
    icon: Baby,
    label: 'Crianças',
    desc: 'Pulmões em desenvolvimento são mais suscetíveis a danos permanentes causados por poluentes.',
  },
  {
    icon: Users,
    label: 'Idosos',
    desc: 'Sistema imunológico e respiratório enfraquecidos amplificam os efeitos da exposição à fumaça.',
  },
  {
    icon: Wind,
    label: 'Asmáticos',
    desc: 'Partículas finas desencadeiam crises agudas e reduzem progressivamente a capacidade pulmonar.',
  },
]

export default function RiscosSaude() {
  return (
    <section id="riscos" className="py-20 bg-blue-50 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 border-l-4 border-blue-600 pl-4">
            Riscos à Saúde
          </h2>
          <p className="text-gray-600 mt-3 pl-5">
            A fumaça da queima de lixo é um dos poluentes mais perigosos para a saúde humana.
          </p>
        </div>

        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="h-6 w-6 text-orange-500" />
            <h3 className="text-xl font-semibold text-gray-800">Doenças causadas pela fumaça</h3>
          </div>
          <ul className="space-y-2">
            {doencas.map((d) => (
              <li key={d} className="flex items-start gap-2 text-gray-700">
                <AlertTriangle className="h-4 w-4 text-red-400 mt-0.5 shrink-0" />
                {d}
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-10">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Grupos mais vulneráveis</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {gruposVulneraveis.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="bg-white rounded-lg p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="h-5 w-5 text-blue-600" />
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800 font-semibold">
                    {label}
                  </Badge>
                </div>
                <p className="text-gray-600 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <Card className="bg-blue-900 text-white border-none">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <BarChart2 className="h-10 w-10 text-blue-300 shrink-0 mt-1" />
              <div>
                <p className="text-lg font-semibold text-blue-200 mb-1">Dado da OMS</p>
                <p className="text-white leading-relaxed">
                  Segundo a Organização Mundial da Saúde, a poluição do ar é responsável por cerca de{' '}
                  <strong>7 milhões de mortes prematuras por ano</strong> em todo o mundo. A queima de
                  resíduos sólidos contribui diretamente para os índices de poluição do ar em áreas
                  urbanas e periurbanas.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
