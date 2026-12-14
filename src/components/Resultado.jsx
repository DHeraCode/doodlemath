import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { Flecha } from './Doodles'

// Resultado resaltado con botón para copiar
export default function Resultado({ resultado }) {
  const [copia, setCopia] = useState({ de: null, mensaje: '' })
  const mensaje = copia.de === resultado ? copia.mensaje : ''

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(resultado.valor)
      setCopia({ de: resultado, mensaje: '¡Copiado!' })
    } catch {
      setCopia({ de: resultado, mensaje: 'No se pudo copiar. Selecciona el número y cópialo.' })
    }
  }

  return (
    <div aria-live="polite">
      {resultado && (
        <div className="mt-5 border-t-2 border-dashed border-tinta pt-4 text-center">
          <Flecha className="h-8 w-10" />
          <p>
            <span className="resaltado font-mano text-6xl break-all">{resultado.valor}</span>
          </p>
          <p className="mt-2">{resultado.detalle}</p>
          <button type="button" onClick={copiar} className="boton boceto mt-4 inline-flex items-center gap-2 bg-lavanda">
            {mensaje === '¡Copiado!' ? <Check strokeWidth={2.5} aria-hidden="true" /> : <Copy strokeWidth={2.5} aria-hidden="true" />}
            Copiar resultado
          </button>
          <p className="mt-2 text-sm font-bold">{mensaje}</p>
        </div>
      )}
    </div>
  )
}
