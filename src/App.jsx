import Navbar from './components/Navbar'
import Hero from './components/sections/Hero'
import GolpesWhatsApp from './components/sections/GolpesWhatsApp'
import FakeNews from './components/sections/FakeNews'
import ConteudoIA from './components/sections/ConteudoIA'
import SegurancaCelular from './components/sections/SegurancaCelular'
import OndeAjuda from './components/sections/OndeAjuda'

export default function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <main className="pt-16">
        <Hero />
        <GolpesWhatsApp />
        <FakeNews />
        <ConteudoIA />
        <SegurancaCelular />
        <OndeAjuda />
      </main>
    </div>
  )
}
