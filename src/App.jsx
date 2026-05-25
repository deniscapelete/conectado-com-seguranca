import Navbar from './components/Navbar'
import Hero from './components/sections/Hero'
import Problema from './components/sections/Problema'
import RiscosSaude from './components/sections/RiscosSaude'
import ComoDescartar from './components/sections/ComoDescartar'
import Legislacao from './components/sections/Legislacao'
import SobreProjeto from './components/sections/SobreProjeto'

export default function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <main className="pt-16">
        <Hero />
        <Problema />
        <RiscosSaude />
        <ComoDescartar />
        <Legislacao />
        <SobreProjeto />
      </main>
    </div>
  )
}
