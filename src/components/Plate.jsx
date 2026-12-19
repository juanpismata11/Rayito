import SunMark from './SunMark.jsx'
import s from './Plate.module.css'

// Pilar 1 · Plato de peltre: filo rojo, solecito arriba, "RAYITO" estampado abajo — como los platos reales.
export default function Plate({ src, alt, size = 320, position = 'center', zoom = 1, className = '' }) {
  return (
    <figure className={`${s.plate} ${className}`} style={{ '--size': typeof size === 'number' ? `${size}px` : size }}>
      <span className={s.inner}><img src={src} alt={alt} loading="lazy" style={{ objectPosition: position, transform: zoom !== 1 ? `scale(${zoom})` : undefined, transformOrigin: position }} /></span>
      <span className={s.sun}><SunMark size={18} color="var(--tinta)" face="var(--crema)" /></span>
      <span className={s.stamp} aria-hidden="true">RAYITO</span>
    </figure>
  )
}
