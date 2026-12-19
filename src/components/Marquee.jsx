import SunMark from './SunMark.jsx'
import s from './Marquee.module.css'

export default function Marquee({ items, tone = 'verde' }) {
  const row = (
    <span className={s.row}>
      {items.map((t) => (
        <span key={t} className={s.item}>{t}<SunMark size={22} color="var(--amarillo-sol)" face="currentColor" /></span>
      ))}
    </span>
  )
  return (
    <div className={`${s.marquee} ${s[tone]}`}>
      <p className="visually-hidden">{items.join(' · ')}</p>
      <div className={s.track} aria-hidden="true">{row}{row}</div>
    </div>
  )
}
