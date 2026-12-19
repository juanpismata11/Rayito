import { Link } from 'react-router-dom'
import Page from '../components/Page.jsx'
import Reveal from '../components/Reveal.jsx'
import SunMark from '../components/SunMark.jsx'
import MapEmbed from '../components/MapEmbed.jsx'
import { IconPin, IconClock, IconWhats, IconInsta, IconCar, IconPaw, IconArrow } from '../components/Icons.jsx'
import { site, waLink } from '../data/site.js'
import { FEATURES } from '../config.js'
import s from './Visitanos.module.css'

const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']

const hoyIndex = () => (new Date().getDay() + 6) % 7

export default function Visitanos() {
  const hoy = hoyIndex()
  return (
    <Page title="Visítanos" className={s.page}>
      <div className={`wrap ${s.grid}`}>
        <div className={s.head}>
          <p className={`script ${s.kicker}`}>aquí te esperamos</p>
          <h1 className={s.h1}>Av. Panorama <span>1205</span></h1>
          <p className={s.lead}>{site.address.colonia}, {site.address.cp}, {site.address.city} Busca las lamas verdes y el sol rojo.</p>
        </div>

        <Reveal className={s.mapWrap}>
          <div className={s.mapFrame}>
            <MapEmbed
              title="Mapa: Rayito Buena Vida Café en Av. Panorama 1205, León"
              src={site.mapsEmbed}
              label={`${site.address.street}, ${site.address.colonia}, ${site.address.city}`}
              link={site.mapsLink}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <SunMark size={96} className={s.pin} />
          <img className={s.facade} src={import.meta.env.BASE_URL + 'images/terraza-sombrillas-rojas.jpg'} alt="La entrada de Rayito con sombrillas rojas, mesas verdes y plantas" loading="lazy" />
        </Reveal>

        <div className={s.info}>
          <div className={s.block}>
            <h2 className={s.h2}><IconClock /> Horario</h2>
            <ul className={s.hours}>
              {dias.map((d, k) => (
                <li key={d} className={k === hoy ? s.today : ''}>
                  <span>{d}{k === hoy && <em> · hoy</em>}</span>
                  <span>{site.hours.open} am – {site.hours.close}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={s.perks}>
            <p><IconCar /> <span><b>Valet parking</b> los fines de semana.</span></p>
            <p><IconPaw /> <span><b>Pet friendly.</b> Patio con sombra para ellos.</span></p>
          </div>

          <div className={s.actions}>
            <a className="btn" href={site.mapsLink} target="_blank" rel="noreferrer"><IconPin /> Cómo llegar</a>
            <a className="btn btn--verde" href={waLink('¡Hola Rayito! ')} target="_blank" rel="noreferrer"><IconWhats /> WhatsApp</a>
            <a className="btn btn--ghost" href={site.instagram} target="_blank" rel="noreferrer"><IconInsta /> Instagram</a>
          </div>
        </div>

      </div>

      {FEATURES.pedidos ? (
        <section className={`azulejo-rojo ${s.cta}`}>
          <div className={`wrap ${s.ctaInner}`}>
            <h2 className={s.ctaH}>¿Vienen varios?</h2>
            <Link to="/pedir?tab=mesa" className="btn btn--sol">Apartar mesa <IconArrow /></Link>
          </div>
        </section>
      ) : (
        <section className={`azulejo-rojo ${s.cta}`}>
          <div className={`wrap ${s.ctaInner}`}>
            <h2 className={s.ctaH}>¿Ya viste la carta?</h2>
            <Link to="/menu" className="btn btn--sol">Ver el menú <IconArrow /></Link>
          </div>
        </section>
      )}
    </Page>
  )
}
