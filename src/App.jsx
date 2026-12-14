import { useState } from 'react'
import Calculadora from './components/Calculadora'
import Historial from './components/Historial'
import { Estrella, Espiral, Subrayado } from './components/Doodles'
import { useHistorial } from './hooks/useHistorial'
import { MODOS } from './utils/calculos'

export default function App() {
  const [modo, setModo] = useState('porcentaje')
  const { historial, agregar, borrar } = useHistorial()

  return (
    <main className="mx-auto max-w-md px-4 py-8 md:max-w-4xl">
      <header className="mb-6 text-center">
        <div className="flex items-center justify-center gap-3">
          <Estrella className="h-9 w-9 -rotate-12" />
          <h1 className="font-mano text-6xl">DoodleMath</h1>
          <Espiral className="h-9 w-9" />
        </div>
        <Subrayado className="mx-auto h-3 w-56" />
      </header>

      <nav aria-label="Tipo de cálculo" className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-4">
        {Object.entries(MODOS).map(([clave, m]) => (
          <button
            key={clave}
            type="button"
            aria-pressed={modo === clave}
            onClick={() => setModo(clave)}
            className={`boton boceto ${modo === clave ? `${m.color} underline decoration-wavy underline-offset-4` : 'bg-white'}`}
          >
            {m.nombre}
          </button>
        ))}
      </nav>

      <div className="grid items-start gap-8 md:grid-cols-2">
        {/* key: al cambiar de modo se limpia el formulario */}
        <Calculadora key={modo} modo={modo} onCalculo={agregar} />
        <Historial historial={historial} onBorrar={borrar} />
      </div>
    </main>
  )
}
