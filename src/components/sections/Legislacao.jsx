import { Scale, ShieldCheck, ClipboardList } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const direitos = [
  'Acesso ao serviço público de coleta e tratamento de resíduos sólidos.',
  'Transparência sobre a destinação dos resíduos coletados.',
  'Informação sobre os locais de entrega voluntária (ecopontos) disponíveis no município.',
  'Participação na formulação de políticas locais de gestão de resíduos.',
]

const deveres = [
  'Acondicionar e disponibilizar os resíduos de forma adequada para a coleta.',
  'Não descartar resíduos volumosos em locais não autorizados.',
  'Não realizar a queima de resíduos sólidos a céu aberto.',
  'Levar resíduos especiais (pilhas, eletrônicos, medicamentos) aos pontos de coleta específicos.',
]

export default function Legislacao() {
  return (
    <section id="legislacao" className="py-20 bg-green-50 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <Scale className="h-8 w-8 text-green-700" />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Legislação</h2>
          </div>
          <p className="text-gray-600 mt-1">
            Conheça seus direitos e deveres segundo a legislação brasileira.
          </p>
        </div>

        <Card className="mb-8 shadow-md border-l-4 border-green-600">
          <CardHeader>
            <CardTitle className="text-green-800">
              Lei 12.305/2010 — Política Nacional de Resíduos Sólidos (PNRS)
            </CardTitle>
          </CardHeader>
          <CardContent className="text-gray-700 text-sm leading-relaxed space-y-3">
            <p>
              A PNRS é o principal marco legal sobre resíduos sólidos no Brasil. Ela institui a
              responsabilidade compartilhada pelo ciclo de vida dos produtos entre fabricantes,
              importadores, distribuidores, comerciantes, consumidores e titulares dos serviços de
              limpeza urbana.
            </p>
            <p>
              A lei proíbe expressamente o lançamento de resíduos em locais não autorizados, a queima
              a céu aberto e o funcionamento de lixões. Prevê também a implementação da{' '}
              <strong>logística reversa</strong> — sistema pelo qual os fabricantes devem recolher e
              dar destinação adequada a produtos como embalagens, eletrônicos, pilhas e medicamentos.
            </p>
            <p>
              O descumprimento pode resultar em multas, interdição de atividades e responsabilização
              civil e criminal.
            </p>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="shadow-md">
            <CardHeader>
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-6 w-6 text-green-700" />
                <CardTitle className="text-green-800">Direitos do Cidadão</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {direitos.map((d) => (
                  <li key={d} className="flex items-start gap-2 text-gray-700 text-sm">
                    <ShieldCheck className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                    {d}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardHeader>
              <div className="flex items-center gap-3">
                <ClipboardList className="h-6 w-6 text-blue-700" />
                <CardTitle className="text-blue-800">Deveres do Cidadão</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {deveres.map((d) => (
                  <li key={d} className="flex items-start gap-2 text-gray-700 text-sm">
                    <ClipboardList className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
                    {d}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
