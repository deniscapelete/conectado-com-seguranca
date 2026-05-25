import { useState } from 'react'
import { AlertTriangle, MessageCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const golpes = [
  {
    title: 'Falso prêmio ou sorteio',
    desc: 'Mensagem dizendo que você ganhou um prêmio e precisa clicar em um link ou pagar uma taxa para receber.',
  },
  {
    title: 'Clonagem de número',
    desc: 'Alguém usa o seu número ou o de um conhecido para pedir dinheiro urgente para familiares.',
  },
  {
    title: 'PIX urgente',
    desc: 'Mensagem de um "parente" em apuros pedindo PIX imediato. Sempre ligue para confirmar.',
  },
  {
    title: 'Falso funcionário de banco',
    desc: 'Pessoa se passa por banco dizendo que sua conta foi bloqueada e pedindo seus dados ou senha.',
  },
]

export default function GolpesWhatsApp() {
  const [revelar, setRevelar] = useState(false)

  return (
    <section id="golpes" className="py-16 bg-white px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 border-l-4 border-amber-500 pl-4">
            Golpes pelo WhatsApp
          </h2>
          <p className="text-lg text-gray-600 mt-3 pl-5">
            Cuidado com mensagens que pedem urgência, dinheiro ou dados pessoais.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {golpes.map(({ title, desc }) => (
            <Card key={title} className="shadow-md border-l-4 border-amber-400">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="h-6 w-6 text-amber-500 shrink-0" />
                  <CardTitle className="text-xl">{title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-lg leading-relaxed">{desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-gray-100 rounded-2xl p-6 max-w-sm mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <MessageCircle className="h-5 w-5 text-green-600" />
            <span className="font-semibold text-gray-700">Exemplo de mensagem de golpe</span>
          </div>
          <div className="bg-green-500 text-white rounded-2xl rounded-tl-none px-4 py-3 text-base leading-relaxed mb-4">
            Parabéns! Você foi sorteado e ganhou R$ 5.000,00! Clique no link abaixo em até 2 horas para não perder o prêmio: bit.ly/premi0-falso
          </div>
          <Button
            onClick={() => setRevelar(!revelar)}
            className="w-full bg-amber-500 hover:bg-amber-400 text-white font-semibold py-3 text-lg"
          >
            {revelar ? 'Fechar explicação' : 'Isso é golpe? Descubra'}
          </Button>
          {revelar && (
            <div className="mt-4 bg-red-50 border border-red-200 rounded-xl p-4 text-base text-red-800 leading-relaxed">
              <strong>Sim, é golpe!</strong> Nenhuma empresa séria sorteia prêmios por WhatsApp. Links encurtados (bit.ly) são usados para esconder sites falsos. Nunca clique. Delete a mensagem.
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
