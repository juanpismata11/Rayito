import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import MobileCTA from './components/MobileCTA.jsx'
import Inicio from './pages/Inicio.jsx'
import Menu from './pages/Menu.jsx'
import Pedir from './pages/Pedir.jsx'
import LaCasa from './pages/LaCasa.jsx'
import Visitanos from './pages/Visitanos.jsx'
import NoEncontrado from './pages/NoEncontrado.jsx'
import PreviewWatermark from './components/PreviewWatermark.jsx'
import { FEATURES, SHOW_PREVIEW } from './config.js'

export default function App() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) window.scrollTo(0, 0)
  }, [location.pathname, location.hash])

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <Header />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Inicio />} />
          <Route path="/menu" element={<Menu />} />
          {FEATURES.pedidos && <Route path="/pedir" element={<Pedir />} />}
          <Route path="/la-casa" element={<LaCasa />} />
          <Route path="/visitanos" element={<Visitanos />} />
          <Route path="*" element={<NoEncontrado />} />
        </Routes>
      </AnimatePresence>
      <Footer />
      {FEATURES.pedidos && <MobileCTA />}
      {SHOW_PREVIEW && <PreviewWatermark />}
    </MotionConfig>
  )
}
