// El sol de Rayito: festón de picos + carita serena. Dibujado a mano en SVG.
const points = (() => {
  const n = 22, out = 48, inn = 40
  const pts = []
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 === 0 ? out : inn
    const a = (Math.PI * i) / n - Math.PI / 2
    pts.push(`${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`)
  }
  return `M${pts.join(' L')}Z`
})()

export default function SunMark({ size = 48, color = 'var(--rojo-peltre)', face = 'var(--crema)', className, title }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="-50 -50 100 100"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d={points} fill={color} />
      <circle r="27" fill={face} />
      <g stroke={color} strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-14 -9 q6 -5 11 0" />
        <path d="M3 -9 q6 -5 11 0" />
        <path d="M-11 -2 q3 2 6 0" />
        <path d="M6 -2 q3 2 6 0" />
        <path d="M0 -6 v13 h-4" />
        <path d="M-7 14 q7 4 14 0" />
      </g>
    </svg>
  )
}

export { points as sunPath }
