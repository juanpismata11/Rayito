import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import s from './Sticker.module.css'

// Pilar 4 · Calcomanía. Con `drag` se puede despegar y mover.
const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

export default function Sticker({ children, tone = 'morado', rotate = -4, drag: wantsDrag = false, constraints, className = '', style, label }) {
  // En táctil no arrastramos (no secuestra el scroll): un toque las hace bailar.
  const [fine, setFine] = useState(finePointer)
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const on = () => setFine(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  const drag = wantsDrag && fine
  const tapProps = wantsDrag && !fine
    ? { whileTap: { scale: 1.12, rotate: rotate + 10 }, role: 'img', 'aria-label': label }
    : {}
  const dragProps = drag
    ? {
        drag: true,
        dragConstraints: constraints,
        dragElastic: 0.25,
        dragTransition: { bounceStiffness: 300, bounceDamping: 14 },
        whileDrag: { scale: 1.1, rotate: rotate + 8, cursor: 'grabbing', zIndex: 20 },
        whileHover: { scale: 1.05, rotate: rotate - 2 },
        'aria-label': label,
        role: 'img',
      }
    : { 'aria-hidden': true }
  return (
    <motion.span
      className={`${s.sticker} ${s[tone]} ${drag ? s.draggable : ''} ${className}`}
      style={{ rotate, ...style }}
      {...dragProps}
      {...tapProps}
    >
      {children}
    </motion.span>
  )
}
