import { useState } from 'react'
import { Calculator } from 'lucide-react'
import { MODOS, validar, aNumero } from '../utils/calculos'
import Resultado from './Resultado'

// Formulario del modo activo: valida y calcula
export default function Calculadora({ modo, onCalculo }) {
  const [valores, setValores] = useState(['', ''])
  const [errores, setErrores] = useState(['', ''])
  const [resultado, setResultado] = useState(null)
  const { campos, calcular, color, nombre } = MODOS[modo]

  const cambiar = (i, texto) => {
    setValores(valores.map((v, j) => (j === i ? texto : v)))
    setErrores(errores.map((e, j) => (j === i ? '' : e)))
    setResultado(null) // evita mostrar un resultado desactualizado
  }

  const enviar = (evento) => {
    evento.preventDefault()
    const nuevos = campos.map((c, i) => validar(valores[i], c.maximo))
    setErrores(nuevos)
    if (nuevos.some(Boolean)) return
    const r = calcular(...valores.map(aNumero))
    setResultado(r)
    onCalculo({ ...r, modo: nombre })
  }

  return (
    <section className="papel" aria-label={nombre}>
      <form onSubmit={enviar} noValidate className="space-y-4">
        {campos.map((campo, i) => (
          <div key={campo.etiqueta}>
            <label htmlFor={`campo-${i}`} className="mb-1 block font-bold">
              {campo.etiqueta}
            </label>
            <input
              id={`campo-${i}`}
              type="text"
              inputMode="decimal"
              autoComplete="off"
              value={valores[i]}
              onChange={(e) => cambiar(i, e.target.value)}
              aria-invalid={Boolean(errores[i])}
              aria-describedby={errores[i] ? `error-${i}` : undefined}
              className="boceto w-full bg-crema px-4 py-3 text-lg"
            />
            {errores[i] && (
              <p id={`error-${i}`} role="alert" className="mt-1 text-sm font-bold text-red-800">
                {errores[i]}
              </p>
            )}
          </div>
        ))}
        <button type="submit" className={`boton boceto flex w-full items-center justify-center gap-2 ${color}`}>
          <Calculator strokeWidth={2.5} aria-hidden="true" />
          Calcular
        </button>
      </form>
      <Resultado resultado={resultado} />
    </section>
  )
}
