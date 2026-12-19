import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Page from '../components/Page.jsx'
import Reveal from '../components/Reveal.jsx'
import SunMark from '../components/SunMark.jsx'
import Sticker from '../components/Sticker.jsx'
import { IconArrow, IconPaw, IconInsta } from '../components/Icons.jsx'
import { site } from '../data/site.js'
import { FEATURES } from '../config.js'
import s from './LaCasa.module.css'

const ustedes = [
  { src: import.meta.env.BASE_URL + 'images/lattes-portavasos.jpg', alt: 'Dos lattes fríos sobre portavasos de Rayito', r: -3 },
  { src: import.meta.env.BASE_URL + 'images/omelette-suculento-mesa.jpg', alt: 'Omelette y enchiladas sobre mesa de azulejo verde', r: 2 },
  { src: import.meta.env.BASE_URL + 'images/smoothie-stickers.jpg', alt: 'Smoothie con calcomanías del sol y de la mano de Rayito', r: -1.5 },
  { src: import.meta.env.BASE_URL + 'images/carta-en-mano.jpg', alt: 'Alguien sostiene la carta de Rayito en la terraza', r: 3 },
]

export default function LaCasa() {
  return (
    <Page title="La casa" className={s.page}>
      <header className={`wrap ${s.hero}`}>
        <div className={s.heroText}>
          <p className="eyebrow"><SunMark size={20} /> Valle del Campestre, León</p>
          <h1 className={s.h1}>La casa de la <span>buena vida</span></h1>
          <p className={s.lead}>
            Lamas verdes por fuera, azulejo rojo por dentro y un patio con olivo donde el sol entra por la lona.
            Aquí el desayuno mexicano se sirve en peltre y se platica sin prisa.
          </p>
        </div>
        <div className={s.heroImgs}>
          <motion.img initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className={s.hi1} src={import.meta.env.BASE_URL + 'images/fachada-verde.jpg'} alt="Fachada de lamas verdes con el letrero rojo de Rayito" />
          <motion.img initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className={s.hi2} src={import.meta.env.BASE_URL + 'images/interior-azulejo-rojo.jpg'} alt="Barra con muro de azulejo rojo y el letrero Rayito Buena vida" />
          <Sticker tone="rojo" rotate={8} className={s.heroSticker}>Green lab &amp;<br />all day brunch</Sticker>
        </div>
      </header>

      <section className={s.salon} aria-labelledby="salon-t">
        <div className={`wrap ${s.salonGrid}`}>
          <Reveal className={s.salonBig}>
            <img src={import.meta.env.BASE_URL + 'images/patio.jpg'} alt="Patio con mesas de azulejo verde y rojo, sillas rojas, olivo y sombrillas" loading="lazy" />
          </Reveal>
          <Reveal className={s.salonText} delay={0.1}>
            <h2 id="salon-t" className={s.h2}>Tres rincones</h2>
            <dl className={s.rincones}>
              <div><dt>El patio</dt><dd>Gravilla, olivo, sombrillas y mesas de azulejo. El favorito de los perros.</dd></div>
              <div><dt>La terraza</dt><dd>Bajo las sombrillas rojas, viendo pasar Av. Panorama.</dd></div>
              <div><dt>Adentro</dt><dd>Sillas mostaza, bancas largas y un mural de manos dibujadas en la pared.</dd></div>
            </dl>
          </Reveal>
          <Reveal className={s.salonSmall} delay={0.15}>
            <img src={import.meta.env.BASE_URL + 'images/interior-bancas.jpg'} alt="Interior con bancas, mesas rojas y sillas mostaza frente a un mural de manos" loading="lazy" />
          </Reveal>
        </div>
      </section>

      <section className={`azulejo-verde ${s.pets}`} aria-labelledby="pets-t">
        <div className={`wrap ${s.petsGrid}`}>
          <Reveal className={s.petPhoto}>
            <img src={import.meta.env.BASE_URL + 'images/perro-en-rayito.jpg'} alt="Un weimaraner sonriente con arnés frente al letrero de Rayito" loading="lazy" />
          </Reveal>
          <Reveal className={s.petText} delay={0.1}>
            <IconPaw className={s.paw} />
            <h2 id="pets-t" className={s.h2}>Tu perro también es cliente frecuente</h2>
            <p>Somos pet friendly de verdad: tráelo, siéntalo en el patio y que te vea desayunar. En nuestras historias tienen su propia sección.</p>
            {FEATURES.pedidos ? (
              <Link to="/pedir?tab=mesa" className="btn btn--sol">Apartar mesa con perrito <IconArrow /></Link>
            ) : (
              <Link to="/visitanos" className="btn btn--sol">Ven con tu perrito <IconArrow /></Link>
            )}
          </Reveal>
        </div>
      </section>

      <section className={s.ustedes} aria-labelledby="ust-t">
        <div className="wrap">
          <Reveal className={s.ustHead}>
            <h2 id="ust-t" className={s.h2}>Ustedes</h2>
            <p className={`script ${s.ustNote}`}>las fotos que nos mandan (y que nos encanta metichear)</p>
          </Reveal>
          <ul className={s.wall}>
            {ustedes.map((u, k) => (
              <Reveal as="li" key={u.src} delay={k * 0.06} className={s.polaroid} style={{ '--r': `${u.r}deg` }}>
                <img src={u.src} alt={u.alt} loading="lazy" />
              </Reveal>
            ))}
          </ul>
          <Reveal className={s.ustCta}>
            <a className="btn btn--ghost" href={site.instagram} target="_blank" rel="noreferrer"><IconInsta /> Etiquétanos en {site.instagramHandle}</a>
          </Reveal>
        </div>
      </section>

      <section className={s.tiendita} aria-labelledby="tienda-t">
        <div className={`wrap ${s.tiendaGrid}`}>
          <Reveal className={s.tiendaText}>
            <p className="eyebrow">La tiendita</p>
            <h2 id="tienda-t" className={s.h2}>Llévate un rayito</h2>
            <p className={s.lead}>Gorras rojas con el sol bordado, playeras y calcomanías de “¿Y si sale bien?” y “Que te vaya chido”. Están colgadas en el salón — pregúntalas en caja.</p>
          </Reveal>
          <Reveal className={s.cap} delay={0.05}><img src={import.meta.env.BASE_URL + 'images/gorras-rayito.jpg'} alt="Dos gorras rojas con el sol de Rayito bordado sobre fondo azul con letras amarillas" loading="lazy" /></Reveal>
          <Reveal className={s.stick} delay={0.1}><img src={import.meta.env.BASE_URL + 'images/stickers.jpg'} alt="Calcomanías de Rayito: ¿Y si sale bien?, Que te vaya chido y corazón de melón" loading="lazy" /></Reveal>
          <Reveal className={s.merch} delay={0.15}><img src={import.meta.env.BASE_URL + 'images/salon-merch.jpg'} alt="Salón con playeras de Rayito colgadas junto a las mesas" loading="lazy" /></Reveal>
        </div>
      </section>

      <section className={s.valet} aria-labelledby="valet-t">
        <div className={`wrap ${s.valetGrid}`}>
          <Reveal className={s.poster}><img src={import.meta.env.BASE_URL + 'images/valet-parking.jpg'} alt="Ilustración de Rayito: ya tenemos valet parking los fines de semana" loading="lazy" /></Reveal>
          <Reveal className={s.valetText} delay={0.1}>
            <h2 id="valet-t" className={s.h2}>Fin de semana sin vueltas</h2>
            <p className={s.lead}>Sábados y domingos hay valet parking. Tú llegas, entregas las llaves y te vas directo a la mesa.</p>
            <Link to="/visitanos" className="btn">Cómo llegar <IconArrow /></Link>
          </Reveal>
          <Reveal className={s.poster2} delay={0.15}><img src={import.meta.env.BASE_URL + 'images/consejito-alma-en-calma.jpg'} alt="Ilustración de Rayito: Qué bonita se ve la vida, con el alma en calma" loading="lazy" /></Reveal>
        </div>
      </section>
    </Page>
  )
}
