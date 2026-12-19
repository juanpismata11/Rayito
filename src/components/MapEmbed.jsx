import { useEffect, useState } from 'react'
import SunMark from './SunMark.jsx'
import { IconPin } from './Icons.jsx'
import s from './MapEmbed.module.css'

// Escritorio: mapa de Google embebido (con un filtro cálido para que no desentone).
// Celular: tarjeta de ubicación estilo Rayito (calles dibujadas sobre crema, pin con el sol)
// con botones para abrir Google Maps o Waze. En el celular la gente abre la app de mapas
// de todos modos, y así evitamos que el iframe de Google se dibuje mal.
const MOBILE = '(max-width: 767px)'

function useMobile() {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia(MOBILE).matches)
  useEffect(() => {
    const mq = window.matchMedia(MOBILE)
    const on = () => setM(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return m
}

function queryFrom(src) {
  try {
    return new URL(src).searchParams.get('q') || ''
  } catch {
    return ''
  }
}

function Pin() {
  return (
    <svg className={s.pinSvg} width="64" height="82" viewBox="0 0 64 82" aria-hidden="true">
      <path d="M32 3C16 3 4 15 4 31c0 21 28 48 28 48s28-27 28-48C60 15 48 3 32 3z" fill="var(--rojo-peltre)" stroke="var(--tinta)" strokeWidth="3" />
      <g transform="translate(10 9)">
        <SunMark size={44} color="var(--amarillo-sol)" face="var(--crema)" />
      </g>
    </svg>
  )
}

function LocationCard({ q, label, link, title }) {
  const gmaps = link || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
  const waze = `https://waze.com/ul?q=${encodeURIComponent(q)}&navigate=yes`
  return (
    <div className={s.card} role="group" aria-label={title || 'Ubicación'}>
      <div className={s.pin}><Pin /></div>
      <div className={s.sheet}>
        <p className={s.addr}><IconPin /> <span>{label || q}</span></p>
        <div className={s.btns}>
          <a className={`btn ${s.grow}`} href={gmaps} target="_blank" rel="noopener noreferrer">Abrir en Google Maps</a>
          <a className="btn btn--ghost" href={waze} target="_blank" rel="noopener noreferrer">Waze</a>
        </div>
      </div>
    </div>
  )
}

export default function MapEmbed({ src, title, label, link, className, ...rest }) {
  const mobile = useMobile()
  const q = queryFrom(src)
  if (mobile && q) return <LocationCard q={q} label={label} link={link} title={title} />
  return <iframe title={title} src={src} className={`${s.iframe} ${className || ''}`} {...rest} />
}
