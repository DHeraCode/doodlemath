import { useEffect, useState } from 'react'

const CLAVE = 'doodlemath:historial'

function leer() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE))
    return Array.isArray(datos) ? datos.slice(0, 10) : []
  } catch {
    return []
  }
}

// Guarda los últimos 10 cálculos en localStorage
export function useHistorial() {
  const [historial, setHistorial] = useState(leer)

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(historial))
    } catch {
      // Sin almacenamiento: el historial dura solo esta sesión
    }
  }, [historial])

  const agregar = (item) =>
    setHistorial((previo) => [{ ...item, id: Date.now() }, ...previo].slice(0, 10))
  const borrar = () => setHistorial([])

  return { historial, agregar, borrar }
}
