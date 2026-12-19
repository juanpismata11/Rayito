import { Link } from 'react-router-dom'
import Page from '../components/Page.jsx'
import SunMark from '../components/SunMark.jsx'

export default function NoEncontrado() {
  return (
    <Page title="No encontrado">
      <div className="wrap" style={{ padding: '96px var(--gutter) 160px', display: 'grid', gap: 24, justifyItems: 'start' }}>
        <SunMark size={120} />
        <h1 style={{ fontSize: 'var(--t-2xl)' }}>Esta página se nos nubló</h1>
        <p style={{ fontSize: 'var(--t-lg)' }}>Pero el desayuno sigue. ¿Y si mejor ves el menú?</p>
        <Link to="/menu" className="btn">Ver el menú</Link>
      </div>
    </Page>
  )
}
