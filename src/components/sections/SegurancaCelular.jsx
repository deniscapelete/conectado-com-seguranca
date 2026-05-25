import { useState } from 'react'
import { CheckSquare, Square, Smartphone, Key } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const checklistItems = [
  'Tenho bloqueio de tela ativado (senha, PIN ou digital)',
  'Uso senhas diferentes para apps importantes (banco, e-mail)',
  'Não clico em links que chegam por mensagem de desconhecidos',
  'Só instalo aplicativos da loja oficial (Google Play ou App Store)',
  'Meu celular tem as atualizações de segurança em dia',
  'Não uso Wi-Fi público para acessar banco ou fazer pagamentos',
  'Tenho um e-mail de recuperação cadastrado no celular',
  'Não compartilho minha senha com ninguém, nem com família',
]

export default function SegurancaCelular() {
  const [marcados, setMarcados] = useState([])

  const toggleItem = (index) => {
    setMarcados((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    )
  }

  const todos = marcados.length === checklistItems.length

  return (
    <section id="celular" className="py-16 bg-blue-50 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 border-l-4 border-blue-500 pl-4">
            Segurança no celular
          </h2>
          <p className="text-lg text-gray-600 mt-3 pl-5">
            Pequenos hábitos protegem seus dados e seu dinheiro. Marque os que você já faz:
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 mb-8">
          <ul className="space-y-3">
            {checklistItems.map((item, index) => (
              <li key={index}>
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full flex items-center gap-3 text-left text-lg text-gray-800 py-2 hover:text-blue-700 transition-colors min-h-[48px]"
                >
                  {marcados.includes(index)
                    ? <CheckSquare className="h-6 w-6 text-blue-500 shrink-0" />
                    : <Square className="h-6 w-6 text-gray-400 shrink-0" />
                  }
                  {item}
                </button>
              </li>
            ))}
          </ul>
          {todos && (
            <div className="mt-6 bg-green-50 border border-green-300 rounded-xl p-4 text-green-800 text-lg font-semibold text-center">
              Parabéns! Você já adota todos os hábitos de segurança!
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="shadow-md">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Key className="h-6 w-6 text-blue-500" />
                <CardTitle className="text-xl">Gerenciadores de senha</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-base text-gray-700 leading-relaxed">
                Aplicativos como Google Password Manager (gratuito, já vem no Android) guardam suas senhas com segurança. Você só precisa lembrar de uma senha principal.
              </p>
            </CardContent>
          </Card>
          <Card className="shadow-md">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Smartphone className="h-6 w-6 text-blue-500" />
                <CardTitle className="text-xl">Como identificar apps falsos</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-base text-gray-700 leading-relaxed">
                Antes de instalar, veja a quantidade de avaliações e a nota do app. Apps falsos têm poucas avaliações e comentários suspeitos. Sempre verifique o nome do desenvolvedor.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
