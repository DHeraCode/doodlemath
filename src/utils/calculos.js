const formato = new Intl.NumberFormat('es', { maximumFractionDigits: 2 })
export const f = (n) => formato.format(n)

// Devuelve un mensaje de error, o '' si el valor es válido. Acepta coma o punto.
export function validar(texto, maximo = 1e12) {
  const limpio = texto.trim()
  if (!limpio) return 'Escribe un número para continuar.'
  if (!/^\d+([.,]\d+)?$/.test(limpio)) return 'Usa solo números positivos, por ejemplo 25 o 12,5.'
  const n = aNumero(limpio)
  if (n <= 0) return 'El número debe ser mayor que cero.'
  if (n > maximo) return `El máximo permitido es ${f(maximo)}.`
  return ''
}

export const aNumero = (texto) => Number(texto.trim().replace(',', '.'))

// Cada modo define sus campos y cómo calcular
export const MODOS = {
  porcentaje: {
    nombre: 'Porcentaje',
    color: 'bg-sol',
    campos: [{ etiqueta: 'Porcentaje (%)' }, { etiqueta: 'Del número' }],
    calcular: (p, n) => ({
      valor: f((p * n) / 100),
      detalle: `El ${f(p)}% de ${f(n)}`,
    }),
  },
  descuento: {
    nombre: 'Descuento',
    color: 'bg-menta',
    campos: [{ etiqueta: 'Precio original' }, { etiqueta: 'Descuento (%)', maximo: 100 }],
    calcular: (precio, d) => {
      const ahorro = (precio * d) / 100
      return {
        valor: f(precio - ahorro),
        detalle: `Precio final de ${f(precio)} con ${f(d)}%. Ahorras ${f(ahorro)}`,
      }
    },
  },
  entre: {
    nombre: '¿Qué % es?',
    color: 'bg-cielo',
    campos: [{ etiqueta: 'Este número' }, { etiqueta: 'Sobre el total' }],
    calcular: (parte, total) => ({
      valor: `${f((parte / total) * 100)}%`,
      detalle: `${f(parte)} respecto a ${f(total)}`,
    }),
  },
  propina: {
    nombre: 'Propina',
    color: 'bg-coral',
    campos: [{ etiqueta: 'Total de la cuenta' }, { etiqueta: 'Propina (%)', maximo: 100 }],
    calcular: (cuenta, p) => {
      const propina = (cuenta * p) / 100
      return {
        valor: f(propina),
        detalle: `Propina del ${f(p)}% sobre ${f(cuenta)}. Total a pagar: ${f(cuenta + propina)}`,
      }
    },
  },
}
