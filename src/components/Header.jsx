import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import SunMark from './SunMark.jsx'
import { useOrder } from '../context/OrderContext.jsx'
import { IconBag } from './Icons.jsx'
import { FEATURES } from '../config.js'
import s from './Header.module.css'

const links = [
  { to: '/menu', label: 'Menú' },
  { to: '/la-casa', label: 'La casa' },
  { to: '/visitanos', label: 'Visítanos' },
]

export default function Header() {
  const { pathname } = useLocation()
  const { count } = useOrder()
  const [open, setOpen] = useState(false)
  const [turns, setTurns] = useState(0)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => { setOpen(false); setTurns((t) => t + 1) }, [pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`${s.header} ${scrolled ? s.scrolled : ''}`}>
      <div className={`wrap ${s.bar}`}>
        <Link to="/" className={s.brand} aria-label="Rayito Buena vida — inicio">
          <motion.span className={s.sun} animate={{ rotate: turns * 90 }} transition={{ type: 'spring', stiffness: 60, damping: 12 }}>
            <SunMark size={44} className={s.spin} />
          </motion.span>
          <span className={s.word}>
            RAYITO
            <span className={`script ${s.buena}`}>Buena vida</span>
          </span>
        </Link>

        <nav className={s.nav} aria-label="Principal">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => `${s.link} ${isActive ? s.active : ''}`}>
              {l.label}
            </NavLink>
          ))}
          {FEATURES.pedidos ? (
            <Link to="/pedir" className={`btn ${s.cta}`}>
              <IconBag /> Pedir
              {count > 0 && <span className={s.badge} aria-label={`${count} en tu bolsa`}>{count}</span>}
            </Link>
          ) : (
            <Link to="/menu" className={`btn ${s.cta}`}>Ver el menú</Link>
          )}
        </nav>

        <button
          type="button"
          className={s.burger}
          aria-expanded={open}
          aria-controls="menu-movil"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="visually-hidden">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
          <span className={s.lines} data-open={open} aria-hidden="true"><i /><i /></span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-movil"
            className={`azulejo-rojo ${s.sheet}`}
            initial={{ clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Móvil" className={s.sheetNav}>
              {[{ to: '/', label: 'Inicio' }, ...links, ...(FEATURES.pedidos ? [{ to: '/pedir', label: 'Pedir' }] : [])].map((l, k) => (
                <motion.div key={l.to} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.12 + k * 0.05 } }}>
                  <NavLink to={l.to} end className={({ isActive }) => `${s.sheetLink} ${isActive ? s.sheetActive : ''}`}>{l.label}</NavLink>
                </motion.div>
              ))}
            </nav>
            <p className={`script ${s.sheetNote}`}>Pura buena vibra, todos los días</p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
