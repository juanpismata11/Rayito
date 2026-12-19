import { motion } from 'framer-motion'

const small = typeof window !== 'undefined' && window.matchMedia('(max-width: 859px)').matches

// Pilar 3 · "sale como el sol": sube con resorte suave al entrar en pantalla.
export default function Reveal({ as = 'div', delay = 0, y = 24, children, ...rest }) {
  const M = motion[as] || motion.div
  return (
    <M
      initial={{ opacity: 0, y: small ? Math.min(y, 14) : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ type: 'spring', stiffness: small ? 160 : 120, damping: small ? 24 : 18, delay: small ? delay / 2 : delay }}
      {...rest}
    >
      {children}
    </M>
  )
}
