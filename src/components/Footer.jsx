import { Link } from 'react-router-dom'
import SunMark from './SunMark.jsx'
import { site, waLink } from '../data/site.js'
import { IconInsta, IconWhats, IconPin, IconClock } from './Icons.jsx'
import { FEATURES } from '../config.js'
import s from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={s.footer}>
      <div className={`wrap ${s.grid}`}>
        <div className={s.brand}>
          <SunMark size={84} color="var(--amarillo-sol)" face="var(--verde-botella)" className={s.sun} />
          <p className={s.big}>Green lab &amp; all day brunch</p>
          <p className={`script ${s.chido}`}>Que te vaya chido</p>
        </div>

        <div>
          <h2 className={s.h}><IconClock /> Horario</h2>
          <p>{site.hours.label}<br />{site.hours.open} am – {site.hours.close}</p>
          <p className={s.small}>{site.valet}</p>
        </div>

        <div>
          <h2 className={s.h}><IconPin /> Dónde</h2>
          <address>
            {site.address.street}<br />{site.address.colonia}, {site.address.cp}<br />{site.address.city}
          </address>
          <a className={s.small} href={site.mapsLink} target="_blank" rel="noreferrer">Abrir en Google Maps</a>
        </div>

        <div>
          <h2 className={s.h}>Síguenos</h2>
          <ul className={s.list}>
            <li><a href={site.instagram} target="_blank" rel="noreferrer"><IconInsta /> {site.instagramHandle}</a></li>
            <li><a href={waLink('¡Hola Rayito! ')} target="_blank" rel="noreferrer"><IconWhats /> WhatsApp</a></li>
            <li><a href={site.uberEats} target="_blank" rel="noreferrer"><span className={s.uber}>U</span> Uber Eats</a></li>
          </ul>
        </div>
      </div>
      <div className={`wrap ${s.legal}`}>
        <nav aria-label="Pie de página" className={s.mini}>
          <Link to="/menu">Menú</Link>{FEATURES.pedidos && <Link to="/pedir">Pedir</Link>}<Link to="/la-casa">La casa</Link><Link to="/visitanos">Visítanos</Link>
        </nav>
        <p>© {new Date().getFullYear()} Rayito Buena Vida Café · León, Gto.</p>
      </div>
    </footer>
  )
}
