import { Target, GraduationCap } from 'lucide-react'

const ods = [
  { num: 3, label: 'Saúde e Bem-Estar', color: 'bg-green-500' },
  { num: 11, label: 'Cidades Sustentáveis', color: 'bg-orange-500' },
  { num: 12, label: 'Consumo Responsável', color: 'bg-yellow-600' },
]

export default function SobreProjeto() {
  return (
    <section id="sobre" className="py-20 bg-gradient-to-br from-green-800 to-green-900 text-white px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex justify-center mb-4">
          <GraduationCap className="h-14 w-14 text-green-300" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-2">Sobre o Projeto</h2>
        <p className="text-green-300 font-semibold text-lg mb-1">PROJETO EXTENSÃO 2</p>
        <p className="text-green-200 text-sm mb-8">
          Atividades de Extensão: Integração de Competências em Análise e Desenvolvimento de Sistemas I — Turma 001
        </p>

        <p className="text-green-100 leading-relaxed mb-8 max-w-2xl mx-auto">
          Este projeto de extensão universitária tem como objetivo levar informação de qualidade sobre
          o descarte correto de resíduos sólidos e os riscos à saúde provocados pela queima irregular
          de lixo. Por meio da tecnologia e da comunicação acessível, buscamos contribuir para a
          conscientização ambiental e a melhoria da qualidade de vida nas comunidades.
        </p>

        <div className="mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Target className="h-5 w-5 text-green-300" />
            <h3 className="text-lg font-semibold text-green-200">ODS Relacionados</h3>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {ods.map(({ num, label, color }) => (
              <div key={num} className={`${color} rounded-lg px-4 py-2 flex items-center gap-2`}>
                <Target className="h-4 w-4 text-white" />
                <span className="text-white font-semibold text-sm">ODS {num}</span>
                <span className="text-white/80 text-sm">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-green-700 mt-12 pt-6 text-center">
        <p className="text-green-400 text-sm">© {new Date().getFullYear()} Tecnologia e Saúde Ambiental</p>
      </div>
    </section>
  )
}
