import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { consejitos } from '../data/consejitos.js'
import SunMark from './SunMark.jsx'
import { IconNote } from './Icons.jsx'
import s from './Consejito.module.css'

const DURATION = 7000

// Pilar 2 · Consejito: la historia de IG convertida en sección. Barras de progreso como stories.
export default function Consejito() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  const c = consejitos[i]
  const next = () => setI((n) => (n + 1) % consejitos.length)

  useEffect(() => {
    if (paused || reduce) return
    const t = setTimeout(next, DURATION)
    return () => clearTimeout(t)
  }, [i, paused, reduce])

  return (
    <section
      className={s.wrap}
      aria-labelledby="consejito-t"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className={s.rain} aria-hidden="true">
        {Array.from({ length: 9 }).map((_, k) => <span key={k} style={{ '--k': k }} />)}
      </div>
      <div className={`wrap ${s.inner}`}>
        <div className={s.bars} aria-hidden="true">
          {consejitos.map((_, k) => (
            <span key={k} className={s.bar}>
              <span
                className={s.fill}
                data-state={k < i ? 'done' : k === i ? (paused || reduce ? 'hold' : 'run') : 'idle'}
                style={{ '--d': `${DURATION}ms` }}
                key={k === i ? `run-${i}` : k}
              />
            </span>
          ))}
        </div>

        <header className={s.head}>
          <SunMark size={40} color="var(--amarillo-sol)" face="var(--azul-consejito)" />
          <div>
            <h2 id="consejito-t" className={s.label}>Consejito</h2>
            <p className={s.sub}>de la casa, gratis con tu café</p>
          </div>
        </header>

        <div className={s.stage} aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              className={s.quote}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ type: 'spring', stiffness: 110, damping: 18 }}
            >
              <p>{c.text} <mark>{c.hl}</mark></p>
              {c.song && (
                <footer className={s.song}><IconNote /> Suena: {c.song}</footer>
              )}
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className={s.actions}>
          <button type="button" className="btn btn--sol" onClick={next}>Otro consejito</button>
          <span className={s.count}>{i + 1} / {consejitos.length}</span>
        </div>
      </div>
    </section>
  )
}
