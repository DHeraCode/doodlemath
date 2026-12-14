const trazo = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 3,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export const Estrella = ({ className }) => (
  <svg viewBox="0 0 48 48" className={className} {...trazo}>
    <path d="M24 5l5 13 14 1-11 9 4 14-12-8-12 8 4-14-11-9 14-1z" />
  </svg>
)

export const Espiral = ({ className }) => (
  <svg viewBox="0 0 48 48" className={className} {...trazo}>
    <path d="M24 24c3-2 7 2 3 6-6 5-13-2-10-9 4-9 19-8 20 4 1 13-14 20-25 13" />
  </svg>
)

export const Flecha = ({ className }) => (
  <svg viewBox="0 0 64 48" className={className} {...trazo}>
    <path d="M5 8c25-4 44 8 45 30M40 30l10 10 7-13" />
  </svg>
)

export const Subrayado = ({ className }) => (
  <svg viewBox="0 0 200 12" preserveAspectRatio="none" className={className} {...trazo}>
    <path d="M3 8c40-7 70 3 105-1s60-4 89-1" />
  </svg>
)
