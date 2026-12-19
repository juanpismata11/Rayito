import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Page from '../components/Page.jsx'
import SunMark from '../components/SunMark.jsx'
import Sticker from '../components/Sticker.jsx'
import { IconPlus, IconMinus, IconWhats, IconPaw, IconCar, IconBag } from '../components/Icons.jsx'
import { useOrder } from '../context/OrderContext.jsx'
import { findItem, money } from '../data/menu.js'
import { site, waLink } from '../data/site.js'
import s from './Pedir.module.css'

const slots = (() => {
  const out = []
  for (let h = site.hours.openHour; h < site.hours.closeHour; h += 0.5) {
    const hh = Math.floor(h), mm = h % 1 ? '30' : '00'
    out.push(`${hh > 12 ? hh - 12 : hh}:${mm} ${hh < 12 ? 'am' : 'pm'}`)
  }
  return out
})()

const quick = ['omelette-suculento', 'chilaquiles', 'burrito-arrachera', 'nube-vainilla', 'capuccino', 'pan-frances']
const phoneOk = (v) => v.replace(/\D/g, '').length === 10
const todayISO = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)
const prettyDate = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' })
const isWeekend = (iso) => { const d = new Date(`${iso}T12:00:00`).getDay(); return d === 0 || d === 6 }

function Field({ id, label, error, hint, children }) {
  return (
    <div className={`${s.field} ${error ? s.hasError : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && !error && <p className={s.hint} id={`${id}-hint`}>{hint}</p>}
      <AnimatePresence>
        {error && (
          <motion.p className={s.error} id={`${id}-err`} role="alert" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

function Exito({ title, children, onReset }) {
  return (
    <motion.div className={s.success} initial={{ opacity: 0 }} animate={{ opacity: 1 }} role="status">
      <motion.div className={s.sunrise} initial={{ y: 120, rotate: -90 }} animate={{ y: 0, rotate: 0 }} transition={{ type: 'spring', stiffness: 60, damping: 12 }}>
        <SunMark size={140} />
      </motion.div>
      <h2 className={s.successH}>{title}</h2>
      {children}
      <button type="button" className="btn btn--ghost" onClick={onReset}>Hacer otro</button>
      <Sticker tone="nopal" rotate={-6} className={s.chido}>Que te vaya<br />chido</Sticker>
    </motion.div>
  )
}

function PedidoForm() {
  const { lines, add, setQty, clear, total } = useOrder()
  const [f, setF] = useState({ nombre: '', tel: '', modo: 'recoger', direccion: '', hora: '', notas: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null)
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }))

  const mensaje = useMemo(() => {
    const items = lines.map((l) => `• ${l.qty} × ${l.item.name}${l.option ? ` (${l.option.toLowerCase()})` : ''} — ${money(l.qty * l.item.price)}`).join('\n')
    return `¡Hola Rayito! Soy ${f.nombre || '…'} 🙂\nQuiero pedir:\n${items}\nTotal: ${money(total)}\n${f.modo === 'recoger' ? `Paso a recoger a las ${f.hora || '…'}` : `A domicilio: ${f.direccion || '…'} (${f.hora || '…'})`}${f.notas ? `\nNotas: ${f.notas}` : ''}\nTel: ${f.tel}`
  }, [lines, f, total])

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!lines.length) er.bolsa = 'Tu bolsa está vacía. Agrega algo rico (abajo hay ideas).'
    if (!f.nombre.trim()) er.nombre = 'Nos falta tu nombre para gritarlo cuando esté listo.'
    if (!phoneOk(f.tel)) er.tel = 'Pon tu WhatsApp a 10 dígitos, por si hay que avisarte algo.'
    if (!f.hora) er.hora = '¿A qué hora lo quieres? Elige una.'
    if (f.modo === 'domicilio' && f.direccion.trim().length < 8) er.direccion = 'Cuéntanos calle, número y colonia para que llegue bien.'
    setErrors(er)
    if (Object.keys(er).length) {
      document.getElementById(Object.keys(er)[0] === 'bolsa' ? 'bolsa' : `p-${Object.keys(er)[0]}`)?.focus()
      return
    }
    setSent({ mensaje, nombre: f.nombre.trim() })
  }

  if (sent) {
    return (
      <Exito title={`¡Listo, ${sent.nombre.split(' ')[0]}!`} onReset={() => { setSent(null); clear() }}>
        <p className={s.successP}>Tu pedido ya está armado. Así le llega a la cocina por WhatsApp:</p>
        <pre className={s.ticket}>{sent.mensaje}</pre>
        <a className="btn btn--verde" href={waLink(sent.mensaje)} target="_blank" rel="noreferrer"><IconWhats /> Enviar por WhatsApp</a>
        <p className={s.demo}>Demo: en el sitio final este botón abre el chat del negocio con el mensaje listo.</p>
      </Exito>
    )
  }

  return (
    <form className={s.form} onSubmit={submit} noValidate>
      <fieldset className={s.bag}>
        <legend className={s.legend}><IconBag /> Tu bolsa</legend>
        <div id="bolsa" tabIndex={-1}>
          {lines.length === 0 ? (
            <p className={s.emptyBag}>Todavía no hay nada. <Link to="/menu">Ve el menú</Link> o empieza con un favorito:</p>
          ) : (
            <ul className={s.lines}>
              {lines.map((l) => (
                <li key={l.key} className={s.lineItem}>
                  <span className={s.lineName}>{l.item.name}{l.option && <em> · {l.option}</em>}</span>
                  <span className={s.stepper}>
                    <button type="button" onClick={() => setQty(l.key, l.qty - 1)} aria-label={`Quitar uno de ${l.item.name}`}><IconMinus /></button>
                    <span aria-live="polite">{l.qty}</span>
                    <button type="button" onClick={() => setQty(l.key, l.qty + 1)} aria-label={`Agregar uno de ${l.item.name}`}><IconPlus /></button>
                  </span>
                  <span className={s.linePrice}>{money(l.qty * l.item.price)}</span>
                </li>
              ))}
            </ul>
          )}
          {errors.bolsa && <p className={s.error} role="alert">{errors.bolsa}</p>}
          <div className={s.quick}>
            {quick.map((id) => {
              const it = findItem(id)
              return (
                <button key={id} type="button" className={s.quickBtn} onClick={() => { add(id); setErrors((e) => ({ ...e, bolsa: undefined })) }}>
                  <IconPlus /> {it.name} <span>{money(it.price)}</span>
                </button>
              )
            })}
          </div>
          <p className={s.total}><span>Total</span> <b>{money(total)}</b></p>
        </div>
      </fieldset>

      <div className={s.cols}>
        <Field id="p-nombre" label="¿Cómo te llamas?" error={errors.nombre}>
          <input id="p-nombre" autoCapitalize="words" enterKeyHint="next" value={f.nombre} onChange={set('nombre')} autoComplete="name" aria-invalid={!!errors.nombre} aria-describedby={errors.nombre ? 'p-nombre-err' : undefined} />
        </Field>
        <Field id="p-tel" label="Tu WhatsApp" error={errors.tel} hint="10 dígitos, sin lada internacional">
          <input id="p-tel" value={f.tel} onChange={set('tel')} type="tel" inputMode="tel" autoComplete="tel" aria-invalid={!!errors.tel} aria-describedby={errors.tel ? 'p-tel-err' : 'p-tel-hint'} />
        </Field>
      </div>

      <fieldset className={s.radioSet}>
        <legend>¿Cómo lo quieres?</legend>
        <div className={s.radios}>
          {[{ v: 'recoger', t: 'Paso por él', d: 'Listo en barra, en Av. Panorama 1205' }, { v: 'domicilio', t: 'A domicilio', d: 'O pídelo directo por Uber Eats' }].map((o) => (
            <label key={o.v} className={`${s.radio} ${f.modo === o.v ? s.radioOn : ''}`}>
              <input type="radio" name="modo" value={o.v} checked={f.modo === o.v} onChange={set('modo')} />
              <b>{o.t}</b><span>{o.d}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <AnimatePresence initial={false}>
        {f.modo === 'domicilio' && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
            <Field id="p-direccion" label="Dirección de entrega" error={errors.direccion}>
              <input id="p-direccion" value={f.direccion} onChange={set('direccion')} autoComplete="street-address" aria-invalid={!!errors.direccion} aria-describedby={errors.direccion ? 'p-direccion-err' : undefined} />
            </Field>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={s.cols}>
        <Field id="p-hora" label="¿A qué hora?" error={errors.hora}>
          <select id="p-hora" value={f.hora} onChange={set('hora')} aria-invalid={!!errors.hora} aria-describedby={errors.hora ? 'p-hora-err' : undefined}>
            <option value="">Elige una hora</option>
            {slots.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <Field id="p-notas" label="Notas para la cocina (opcional)" hint="Ej. salsa verde aparte, sin cebolla">
          <input id="p-notas" autoComplete="off" value={f.notas} onChange={set('notas')} aria-describedby="p-notas-hint" />
        </Field>
      </div>

      <div className={s.submitRow}>
        <button type="submit" className="btn">Armar mi pedido{total > 0 ? ` · ${money(total)}` : ''}</button>
        <a href={site.uberEats} target="_blank" rel="noreferrer" className={s.alt}>¿Prefieres Uber Eats? Ahí también estamos</a>
      </div>
    </form>
  )
}

function MesaForm() {
  const [f, setF] = useState({ nombre: '', tel: '', personas: 2, fecha: '', hora: '', perrito: false, perritoNombre: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null)
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!f.nombre.trim()) er.nombre = '¿A nombre de quién apartamos?'
    if (!phoneOk(f.tel)) er.tel = 'Un WhatsApp a 10 dígitos para confirmarte.'
    if (!f.fecha) er.fecha = 'Elige el día que vienes.'
    else if (f.fecha < todayISO()) er.fecha = 'Ese día ya pasó — elige uno de hoy en adelante.'
    if (!f.hora) er.hora = 'Elige una hora entre semana o fin.'
    setErrors(er)
    if (Object.keys(er).length) { document.getElementById(`m-${Object.keys(er)[0]}`)?.focus(); return }
    setSent({ ...f })
  }

  if (sent) {
    return (
      <Exito title="¡Mesa apartada!" onReset={() => { setSent(null); setF((p) => ({ ...p, fecha: '', hora: '' })) }}>
        <p className={s.successP}>
          Te esperamos el <b>{prettyDate(sent.fecha)}</b> a las <b>{sent.hora}</b>, mesa para <b>{sent.personas}</b>
          {sent.perrito && <> — y para {sent.perritoNombre ? <b>{sent.perritoNombre}</b> : 'tu perrito'} ya tenemos su agua lista</>}.
        </p>
        {isWeekend(sent.fecha) && <p className={s.successP}><IconCar className={s.inl} /> Es fin de semana: llega tranquilo, hay valet parking.</p>}
        <p className={s.demo}>Demo: en el sitio final esto le llega al negocio para confirmarte por WhatsApp.</p>
      </Exito>
    )
  }

  return (
    <form className={s.form} onSubmit={submit} noValidate>
      <div className={s.cols}>
        <Field id="m-nombre" label="¿A nombre de quién?" error={errors.nombre}>
          <input id="m-nombre" autoCapitalize="words" enterKeyHint="next" value={f.nombre} onChange={set('nombre')} autoComplete="name" aria-invalid={!!errors.nombre} aria-describedby={errors.nombre ? 'm-nombre-err' : undefined} />
        </Field>
        <Field id="m-tel" label="Tu WhatsApp" error={errors.tel} hint="Te confirmamos por ahí">
          <input id="m-tel" value={f.tel} onChange={set('tel')} type="tel" inputMode="tel" autoComplete="tel" aria-invalid={!!errors.tel} aria-describedby={errors.tel ? 'm-tel-err' : 'm-tel-hint'} />
        </Field>
      </div>

      <div className={s.field}>
        <span className={s.labelLike} id="m-personas-l">¿Cuántos vienen?</span>
        <div className={s.people} role="group" aria-labelledby="m-personas-l">
          <button type="button" onClick={() => setF((p) => ({ ...p, personas: Math.max(1, p.personas - 1) }))} aria-label="Una persona menos"><IconMinus /></button>
          <motion.output key={f.personas} initial={{ scale: 1.4 }} animate={{ scale: 1 }} aria-live="polite">{f.personas}</motion.output>
          <button type="button" onClick={() => setF((p) => ({ ...p, personas: Math.min(12, p.personas + 1) }))} aria-label="Una persona más"><IconPlus /></button>
          <span className={s.peopleNote}>{f.personas >= 8 ? 'Grupo grande: te llamamos para acomodarlos.' : f.personas === 1 ? 'Desayuno contigo mismo. Nos encanta.' : 'personas'}</span>
        </div>
      </div>

      <div className={s.cols}>
        <Field id="m-fecha" label="¿Qué día?" error={errors.fecha} hint={f.fecha && isWeekend(f.fecha) ? 'Fin de semana: hay valet parking.' : undefined}>
          <input id="m-fecha" type="date" min={todayISO()} value={f.fecha} onChange={set('fecha')} aria-invalid={!!errors.fecha} aria-describedby={errors.fecha ? 'm-fecha-err' : 'm-fecha-hint'} />
        </Field>
        <Field id="m-hora" label="¿A qué hora?" error={errors.hora}>
          <select id="m-hora" value={f.hora} onChange={set('hora')} aria-invalid={!!errors.hora} aria-describedby={errors.hora ? 'm-hora-err' : undefined}>
            <option value="">Elige una hora</option>
            {slots.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
      </div>

      <label className={`${s.toggle} ${f.perrito ? s.toggleOn : ''}`}>
        <input type="checkbox" checked={f.perrito} onChange={(e) => setF((p) => ({ ...p, perrito: e.target.checked }))} />
        <span className={s.knob} aria-hidden="true"><IconPaw /></span>
        <span><b>¿Vienes con perrito?</b><br /><span className={s.small}>Somos pet friendly. Te damos mesa en el patio.</span></span>
      </label>
      <AnimatePresence initial={false}>
        {f.perrito && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
            <Field id="m-perro" label="¿Cómo se llama? (opcional)">
              <input id="m-perro" autoCapitalize="words" autoComplete="off" value={f.perritoNombre} onChange={set('perritoNombre')} />
            </Field>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={s.submitRow}>
        <button type="submit" className="btn">Apartar mesa</button>
      </div>
    </form>
  )
}

export default function Pedir() {
  const [params, setParams] = useSearchParams()
  const tab = params.get('tab') === 'mesa' ? 'mesa' : 'pedido'
  const tabs = [{ id: 'pedido', label: 'Pedido para llevar' }, { id: 'mesa', label: 'Apartar mesa' }]

  return (
    <Page title={tab === 'mesa' ? 'Apartar mesa' : 'Pedir'} className={s.page}>
      <div className={`wrap ${s.grid}`}>
        <aside className={s.side}>
          <p className={`script ${s.kicker}`}>pide x WhatsApp</p>
          <h1 className={s.h1}>Pide tu <span>buena vida</span></h1>
          <p className={s.lead}>Arma tu pedido y te lo dejamos listo para mandar por WhatsApp. ¿Vienes en bola o con tu perro? Apártate mesa.</p>
          <ul className={s.facts}>
            <li><b>Horario</b> {site.hours.label}, {site.hours.open} am – {site.hours.close}</li>
            <li><b>Dónde</b> {site.address.street}, {site.address.colonia}</li>
            <li><b>Fines</b> Valet parking</li>
          </ul>
          <img className={s.sideImg} src={import.meta.env.BASE_URL + 'images/terraza-sombrillas-rojas.jpg'} alt="Terraza de Rayito con sombrillas rojas y mesas verdes" loading="lazy" />
        </aside>

        <section className={s.panel} aria-label="Formulario">
          <div className={s.tabs} role="tablist" aria-label="¿Qué quieres hacer?">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={tab === t.id}
                aria-controls={`panel-${t.id}`}
                className={`${s.tab} ${tab === t.id ? s.tabOn : ''}`}
                onClick={() => setParams(t.id === 'mesa' ? { tab: 'mesa' } : {}, { replace: true })}
              >
                {tab === t.id && <motion.span layoutId="tabsol" className={s.tabBg} transition={{ type: 'spring', stiffness: 300, damping: 28 }} />}
                <span className={s.tabLabel}>{t.label}</span>
              </button>
            ))}
          </div>
          <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className={s.panelBody}>
            <AnimatePresence mode="wait">
              <motion.div key={tab} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                {tab === 'mesa' ? <MesaForm /> : <PedidoForm />}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      </div>
    </Page>
  )
}
