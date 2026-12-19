import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useOrder } from '../context/OrderContext.jsx'
import { money } from '../data/menu.js'
import { IconBag, IconArrow } from './Icons.jsx'
import s from './MobileCTA.module.css'

// CTA fijo en móvil hacia la página de conversión. Muestra la bolsa si ya hay algo.
export default function MobileCTA() {
  const { pathname } = useLocation()
  const { count, total } = useOrder()
  const hidden = pathname === '/pedir'
  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div className={s.dock} initial={{ y: 100 }} animate={{ y: 0 }} exit={{ y: 100 }} transition={{ type: 'spring', stiffness: 160, damping: 20 }}>
          <Link to="/pedir" className={s.cta}>
            <IconBag />
            {count > 0 ? (
              <span><b>Tu bolsa · {count}</b> <span className={s.total}>{money(total)}</span></span>
            ) : (
              <span><b>Pide x WhatsApp</b> <span className={`${s.total} ${s.extra}`}>o aparta mesa</span></span>
            )}
            <IconArrow className={s.arrow} />
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
