import { Phone, Globe, Shield } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const recursos = [
  {
    icon: Shield,
    nome: 'SaferNet Brasil',
    desc: 'Denúncias de crimes na internet: pornografia infantil, racismo, golpes e mais.',
    contato: '0800 061 8031',
    site: 'safernet.org.br',
  },
  {
    icon: Shield,
    nome: 'Delegacia de Crimes Cibernéticos',
    desc: 'Se você caiu em um golpe, pode registrar boletim de ocorrência online ou na delegacia mais próxima.',
    contato: 'Veja o site da Polícia Civil do seu estado',
    site: null,
  },
  {
    icon: Phone,
    nome: 'Procon',
    desc: 'Problemas com cobranças indevidas, fraudes de consumo ou contratos suspeitos.',
    contato: '151',
    site: null,
  },
  {
    icon: Phone,
    nome: 'Banco Central',
    desc: 'Golpes financeiros, PIX fraudulento ou problemas com instituições financeiras.',
    contato: '145',
    site: null,
  },
  {
    icon: Globe,
    nome: 'Central de Atendimento ao Cidadão',
    desc: 'Serviços municipais de apoio e orientação geral para a população.',
    contato: '156',
    site: null,
  },
]

export default function OndeAjuda() {
  return (
    <section id="ajuda" className="py-16 bg-blue-900 text-white px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Onde buscar ajuda</h2>
          <p className="text-lg text-blue-200">
            Se você caiu em um golpe ou tem dúvidas, procure ajuda. Você não está sozinho.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {recursos.map(({ icon: Icon, nome, desc, contato, site }) => (
            <Card key={nome} className="bg-blue-800 border-blue-700 text-white shadow-md">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <Icon className="h-6 w-6 text-blue-300 shrink-0" />
                  <CardTitle className="text-xl text-white">{nome}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-base text-blue-100 leading-relaxed">{desc}</p>
                <p className="text-base font-semibold text-blue-300">📞 {contato}</p>
                {site && (
                  <p className="text-base text-blue-300">🌐 {site}</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="border-t border-blue-700 mt-12 pt-6 text-center">
          <p className="text-blue-400 text-base">© {new Date().getFullYear()} Conectado com Segurança</p>
        </div>
      </div>
    </section>
  )
}
