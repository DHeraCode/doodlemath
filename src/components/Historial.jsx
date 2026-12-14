import { Trash2 } from 'lucide-react'

// Lista de los últimos 10 cálculos
export default function Historial({ historial, onBorrar }) {
  return (
    <section className="papel" aria-labelledby="titulo-historial">
      <h2 id="titulo-historial" className="font-mano text-3xl">Historial</h2>
      {historial.length === 0 ? (
        <p>Aquí aparecerán tus cálculos. ¡Haz el primero!</p>
      ) : (
        <>
          <ul className="my-3">
            {historial.map((h) => (
              <li key={h.id} className="border-b-2 border-dashed border-tinta/30 py-2">
                <strong className="block text-lg">{h.valor}</strong>
                <span className="text-sm">{h.modo}: {h.detalle}</span>
              </li>
            ))}
          </ul>
          <button type="button" onClick={onBorrar} className="boton boceto flex items-center gap-2 bg-coral">
            <Trash2 strokeWidth={2.5} aria-hidden="true" />
            Borrar historial
          </button>
        </>
      )}
    </section>
  )
}
