import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Page from '../components/Page.jsx'
import Plate from '../components/Plate.jsx'
import SunMark from '../components/SunMark.jsx'
import { IconPlus, IconLeaf, IconArrow } from '../components/Icons.jsx'
import { categories, money } from '../data/menu.js'
import { useOrder } from '../context/OrderContext.jsx'
import { FEATURES } from '../config.js'
import s from './Menu.module.css'

export default function Menu() {
  const { add, count, total } = useOrder()
  const [active, setActive] = useState(categories[0].id)
  const [soloFav, setSoloFav] = useState(false)
  const [sinCarne, setSinCarne] = useState(false)
  const [toast, setToast] = useState(null)
  const chipsRef = useRef(null)

  const visible = useMemo(
    () =>
      categories
        .map((c) => ({ ...c, items: c.items.filter((i) => (!soloFav || i.fav) && (!sinCarne || i.sinCarne)) }))
        .filter((c) => c.items.length),
    [soloFav, sinCarne]
  )

  // Scroll-spy: resalta la categoría visible.
  useEffect(() => {
    const els = visible.map((c) => document.getElementById(c.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-35% 0px -60% 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [visible])

  useEffect(() => {
    const strip = chipsRef.current
    const chip = strip?.querySelector(`[data-id="${active}"]`)
    if (!strip || !chip) return
    const left = chip.offsetLeft - strip.clientWidth / 2 + chip.clientWidth / 2
    strip.scrollTo({ left: Math.max(0, left), behavior: 'smooth' })
  }, [active])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2200)
    return () => clearTimeout(t)
  }, [toast])

  const onAdd = (item, option) => {
    add(item.id, option)
    setToast(`${item.name}${option ? ` (${option.toLowerCase()})` : ''} va a tu bolsa`)
  }

  return (
    <Page title="Menú" className={s.page}>
      <header className={`azulejo-rojo ${s.head}`}>
        <div className={`wrap ${s.headInner}`}>
          <p className={`script ${s.kicker}`}>la carta de la casa</p>
          <h1 className={s.h1}>Menú</h1>
          <p className={s.sub}>Almuerzos mexa, burritos, guisados, lo dulce y un laboratorio verde de bebidas. Todos los días de 8:00 a 2:30.</p>
        </div>
        <SunMark size={220} color="var(--amarillo-sol)" face="var(--rojo-azulejo)" className={s.bigSun} />
      </header>

      <div className={s.sticky}>
        <div className="wrap">
          <nav className={s.chips} ref={chipsRef} aria-label="Categorías del menú">
            {visible.map((c) => (
              <a key={c.id} data-id={c.id} href={`#${c.id}`} className={`${s.chip} ${active === c.id ? s.chipOn : ''}`} aria-current={active === c.id ? 'true' : undefined}>
                {c.name.split(' · ')[0]}
              </a>
            ))}
          </nav>
          <div className={s.filters} role="group" aria-label="Filtros">
            <button type="button" className={s.filter} aria-pressed={soloFav} onClick={() => setSoloFav((v) => !v)}>
              <SunMark size={18} /> Favoritos de ustedes
            </button>
            <button type="button" className={s.filter} aria-pressed={sinCarne} onClick={() => setSinCarne((v) => !v)}>
              <IconLeaf /> Sin carne
            </button>
          </div>
        </div>
      </div>

      <div className={`wrap ${s.body}`}>
        {visible.length === 0 && <p className={s.empty}>Nada con esos filtros… ¿y si quitas uno?</p>}
        {visible.map((c) => (
          <section key={c.id} id={c.id} className={s.cat} aria-labelledby={`${c.id}-t`}>
            <div className={s.catHead}>
              {c.image && <Plate src={c.image} alt={c.imageAlt} size="clamp(104px, 18vw, 200px)" className={s.catPlate} />}
              <div>
                <h2 id={`${c.id}-t`} className={s.h2}>{c.name}</h2>
                <p className={`script ${s.note}`}>{c.note}</p>
              </div>
            </div>
            <ul className={s.items}>
              {c.items.map((i) => (
                <li key={i.id} className={s.item}>
                  <div className={s.line}>
                    <h3 className={s.name}>{i.name}</h3>
                    <span className={s.dots} aria-hidden="true" />
                    <span className={s.price}>{money(i.price)}</span>
                  </div>
                  <p className={s.desc}>{i.desc}</p>
                  <div className={s.meta}>
                    {i.fav && <span className={s.tagFav}><SunMark size={14} /> {i.fav}</span>}
                    {i.sinCarne && <span className={s.tagVeg}>sin carne</span>}
                    {FEATURES.pedidos && <span className={s.actions}>
                      {c.choice ? (
                        c.choice.map((o) => (
                          <button key={o} type="button" className={s.add} onClick={() => onAdd(i, o)} aria-label={`Agregar ${i.name} en ${o.toLowerCase()} a la bolsa`}>
                            <IconPlus /> {o}
                          </button>
                        ))
                      ) : (
                        <button type="button" className={s.add} onClick={() => onAdd(i)} aria-label={`Agregar ${i.name} a la bolsa`}>
                          <IconPlus /> Agregar
                        </button>
                      )}
                    </span>}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className={s.disclaimer}>Precios en pesos mexicanos; pueden cambiar sin aviso. Si tienes alguna alergia, avísanos al pedir.</p>
        {FEATURES.pedidos && count > 0 && (
          <div className={s.bagBar}>
            <span>Llevas <b>{count}</b> en tu bolsa · <b>{money(total)}</b></span>
            <Link to="/pedir" className="btn">Terminar pedido <IconArrow /></Link>
          </div>
        )}
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div className={s.toast} role="status" initial={{ y: 40, opacity: 0, rotate: -4 }} animate={{ y: 0, opacity: 1, rotate: -2 }} exit={{ y: 20, opacity: 0 }}>
            <SunMark size={22} color="var(--amarillo-sol)" face="var(--tinta)" /> {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </Page>
  )
}
