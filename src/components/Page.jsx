import { motion } from 'framer-motion'
import useTitle from '../hooks/useTitle.js'

export default function Page({ title, children, className }) {
  useTitle(title)
  return (
    <motion.main
      id="contenido"
      className={className}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
      exit={{ opacity: 0, y: 10, transition: { duration: 0.22 } }}
    >
      {children}
    </motion.main>
  )
}
