import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Page from '../components/Page.jsx'
import Reveal from '../components/Reveal.jsx'
import Plate from '../components/Plate.jsx'
import Sticker from '../components/Sticker.jsx'
import SunMark from '../components/SunMark.jsx'
import Marquee from '../components/Marquee.jsx'
import Consejito from '../components/Consejito.jsx'
import { IconArrow, IconPaw, IconCar, IconWhats, IconPlus } from '../components/Icons.jsx'
import { site, waLink } from '../data/site.js'
import { findItem, categories, money } from '../data/menu.js'
import { useOrder } from '../context/OrderContext.jsx'
import { FEATURES } from '../config.js'
import s from './Inicio.module.css'

const favoritos = [
  { id: 'omelette-suculento', img: import.meta.env.BASE_URL + 'images/omelette-suculento-mesa.jpg', pos: '42% 82%', zoom: 1.9, rank: '01', note: 'El #1 de ustedes en Uber Eats' },
  { id: 'burrito-arrachera', img: import.meta.env.BASE_URL + 'images/burrito-papas.jpg', pos: '30% 50%', rank: '02', note: '100% de quien lo pidió lo recomienda' },
  { id: 'nube-cocoa', img: import.meta.env.BASE_URL + 'images/nube-cocoa-avellana.jpg', pos: '50% 30%', rank: '03', note: 'Una nube de cocoa encima. Sí, una nube.' },
]

const resenas = [
  { q: 'Estamos tan emocionados y aún sorprendidos por cada detalle… cada ingrediente, fresco y delicioso.', who: 'Lucero L.' },
  { q: 'Muy rico!! Excelente temperatura y presentación!!', who: 'Alma M.' },
  { q: 'Excelente, el desayuno muy completo.', who: 'Nina L.' },
]

export default function Inicio() {
  const heroRef = useRef(null)
  const { add } = useOrder()
  const guisados = categories.find((c) => c.id === 'guisados')

  return (
    <Page className={s.page}>
      {/* HERO */}
      <section className={s.hero} ref={heroRef} aria-labelledby="hero-t">
        <div className={`wrap ${s.heroGrid}`}>
          <div className={s.heroText}>
            <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.2 } }}>
              <SunMark size={20} /> Av. Panorama 1205 · León
            </motion.p>
            <h1 id="hero-t" className={s.h1}>
              <motion.span initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ type: 'spring', stiffness: 90, damping: 16, delay: 0.1 }}>Reinventamos</motion.span>
              <motion.span initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ type: 'spring', stiffness: 90, damping: 16, delay: 0.2 }}>el desayuno</motion.span>
              <motion.span initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ type: 'spring', stiffness: 90, damping: 16, delay: 0.3 }} className={s.red}>mexicano.</motion.span>
            </h1>
            <p className={s.lead}>
              Chilaquiles en plato de peltre, omelettes que se ganaron fans, nubes de café y tacos de guisado — en una mesa de azulejo, con tu perro a un lado. Pura buena vibra desde las {site.hours.open}.
            </p>
            <div className={s.heroCtas}>
              <Link to="/menu" className="btn">Ver el menú <IconArrow /></Link>
              {FEATURES.pedidos ? (
                <Link to="/pedir" className="btn btn--ghost">Pedir o apartar mesa</Link>
              ) : (
                <Link to="/visitanos" className="btn btn--ghost">Cómo llegar</Link>
              )}
            </div>
            <p className={s.rating}>
              <b>{site.uberRating}</b> en Uber Eats · {site.uberReviews} calificaciones
            </p>
          </div>

          <div className={s.heroArt}>
            <motion.figure
              className={s.facade}
              initial={{ opacity: 0, rotate: 0, y: 40 }}
              animate={{ opacity: 1, rotate: 2, y: 0 }}
              transition={{ type: 'spring', stiffness: 70, damping: 16, delay: 0.15 }}
            >
              <img src={import.meta.env.BASE_URL + 'images/fachada-rayito.jpg'} alt="Fachada de Rayito: lamas verdes, letrero rojo con el sol y sombrilla roja sobre la terraza" />
            </motion.figure>
            <motion.div
              className={s.heroPlate}
              initial={{ opacity: 0, scale: 0.6, rotate: -40 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 80, damping: 14, delay: 0.45 }}
            >
              <Plate src={import.meta.env.BASE_URL + 'images/tacos-guisado-peltre.jpg'} alt="Tacos de guisado recién servidos" size="min(56vw, 290px)" position="48% 58%" zoom={1.7} />
            </motion.div>
            <Sticker drag constraints={heroRef} tone="morado" rotate={-8} className={s.st1} label="Calcomanía: ¿Y si sale bien?">¿Y si sale<br />bien?</Sticker>
            <Sticker drag constraints={heroRef} tone="nopal" rotate={6} className={s.st2} label="Calcomanía: Que te vaya chido">Que te vaya<br />chido</Sticker>
            <Sticker drag constraints={heroRef} tone="sol" rotate={-3} className={`${s.st3}`} label="Calcomanía del sol de Rayito">
              <SunMark size={64} />
            </Sticker>
          </div>
        </div>
        <p className={`script ${s.hint}`} aria-hidden="true">despega las calcomanías ↑</p>
      </section>

      <Marquee items={['Abierto diario 8:00 – 2:30', 'Pet friendly', 'Valet los fines de semana', 'Pide x Uber o WhatsApp', 'Green lab & all day brunch']} />

      {/* FAVORITOS */}
      <section className={`azulejo-verde ${s.mesa}`} aria-labelledby="fav-t">
        <div className="wrap">
          <Reveal className={s.mesaHead}>
            <h2 id="fav-t" className={s.h2}>Lo que <span className={s.yellow}>ustedes</span> piden</h2>
            <p className={`script ${s.mesaNote}`}>los favoritos, según la gente</p>
          </Reveal>
          <ol className={s.favs}>
            {favoritos.map((f, k) => {
              const item = findItem(f.id)
              return (
                <Reveal as="li" key={f.id} className={`${s.fav} ${k % 2 ? s.favAlt : ''}`} delay={0.05}>
                  <Plate src={f.img} alt={item.name} position={f.pos} zoom={f.zoom || 1} size="clamp(220px, 34vw, 380px)" className={s.favPlate} />
                  <div className={s.favCard}>
                    <span className={s.rank}>{f.rank}</span>
                    <h3 className={s.h3}>{item.name}</h3>
                    <p className={s.favNote}>{f.note}</p>
                    <p>{item.desc}</p>
                    <div className={s.favFoot}>
                      <span className={s.price}>{money(item.price)}</span>
                      {FEATURES.pedidos && (
                        <button type="button" className={s.add} onClick={() => add(item.id)}>
                          <IconPlus /> A la bolsa
                        </button>
                      )}
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </ol>
          <Reveal className={s.center}>
            <Link to="/menu" className="btn btn--sol">Toda la carta <IconArrow /></Link>
          </Reveal>
        </div>
      </section>

      {/* GUISADOS */}
      <section className={s.guisados} aria-labelledby="gui-t">
        <div className={`wrap ${s.guiGrid}`}>
          <Reveal className={s.guiText}>
            <p className="eyebrow">Guisados · arma tu plato</p>
            <h2 id="gui-t" className={s.h2}>¿Taco <span className="script">o</span> keka?</h2>
            <p className={s.lead}>Tú eliges en qué va. Cada guisado a <b>{money(39)}</b>, para armar tu plato como se te antoje.</p>
            <ul className={s.guiList}>
              {guisados.items.map((g) => <li key={g.id}>{g.name}</li>)}
            </ul>
          </Reveal>
          <Reveal className={s.guiPhoto} delay={0.1}>
            <img src={import.meta.env.BASE_URL + 'images/tacos-guisado-peltre.jpg'} alt="Tres tacos de guisado en plato de peltre sobre azulejo rojo al sol de la mañana" loading="lazy" />
            <span className={s.priceBadge}><b>$39</b> c/u</span>
          </Reveal>
        </div>
      </section>

      <Consejito />

      {/* AQUÍ */}
      <section className={s.aqui} aria-labelledby="aqui-t">
        <div className={`wrap ${s.aquiGrid}`}>
          <Reveal className={s.aquiText}>
            <p className="eyebrow">Aquí</p>
            <h2 id="aqui-t" className={s.h2}>Un patio con olivo y sombrillas rojas</h2>
            <p className={s.lead}>Mesas de azulejo verde y rojo, sillas rojas, gravilla bajo los pies y el sol filtrándose por la lona. Para desayunar sin prisa.</p>
            <ul className={s.perks}>
              <li><IconPaw /> <span><b>Pet friendly.</b> Tu perro también es cliente frecuente.</span></li>
              <li><IconCar /> <span><b>Valet parking</b> los fines de semana.</span></li>
            </ul>
            <Link to="/la-casa" className="btn btn--ghost">Conoce la casa <IconArrow /></Link>
          </Reveal>
          <div className={s.aquiPhotos}>
            <Reveal className={s.p1}><img src={import.meta.env.BASE_URL + 'images/patio.jpg'} alt="Patio de Rayito con mesas de azulejo, sillas rojas, olivo y sombrillas" loading="lazy" /></Reveal>
            <Reveal className={s.p2} delay={0.1}><img src={import.meta.env.BASE_URL + 'images/perro-en-rayito.jpg'} alt="Un perro weimaraner feliz frente al letrero de Rayito" loading="lazy" /></Reveal>
            <Reveal className={s.p3} delay={0.2}><img src={import.meta.env.BASE_URL + 'images/lattes-portavasos.jpg'} alt="Lattes fríos sobre portavasos de Rayito" loading="lazy" /></Reveal>
          </div>
        </div>
      </section>

      {/* RESEÑAS */}
      <section className={s.resenas} aria-labelledby="res-t">
        <div className="wrap">
          <Reveal><h2 id="res-t" className={s.h2Small}>Lo que nos escriben</h2></Reveal>
          <div className={s.notes}>
            {resenas.map((r, k) => (
              <Reveal as="figure" key={r.who} className={s.note} delay={k * 0.08} style={{ '--r': `${[-2, 1.5, -1][k]}deg` }}>
                <blockquote>“{r.q}”</blockquote>
                <figcaption className="script">— {r.who}, vía Uber Eats</figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={`azulejo-rojo ${s.final}`} aria-labelledby="fin-t">
        <Reveal className={`wrap ${s.finalInner}`}>
          <h2 id="fin-t" className={s.finalH}>¿Se te antojó?</h2>
          {FEATURES.pedidos ? (
            <p>Arma tu pedido aquí y te lo mandamos listo por WhatsApp, o pídelo por Uber.</p>
          ) : (
            <p>Te esperamos en Av. Panorama 1205, todos los días desde las 8:00. También puedes pedir por Uber o WhatsApp.</p>
          )}
          <div className={s.heroCtas}>
            {FEATURES.pedidos ? (
              <Link to="/pedir" className="btn btn--sol">Armar mi pedido <IconArrow /></Link>
            ) : (
              <Link to="/visitanos" className="btn btn--sol">Cómo llegar <IconArrow /></Link>
            )}
            <a href={waLink('¡Hola Rayito! Quiero hacer un pedido')} target="_blank" rel="noreferrer" className="btn btn--ghost"><IconWhats /> WhatsApp</a>
          </div>
        </Reveal>
      </section>
    </Page>
  )
}
