import s from './PreviewWatermark.module.css'

// Marca de agua de presentación. Se apaga con SHOW_PREVIEW en src/config.js.
const ROWS = 14
const PER_ROW = 8

export default function PreviewWatermark() {
  return (
    <div className={s.layer} aria-hidden="true">
      <div className={s.field}>
        {Array.from({ length: ROWS }).map((_, r) => (
          <div key={r} className={s.row} style={{ marginLeft: r % 2 ? '-120px' : '0' }}>
            {Array.from({ length: PER_ROW }).map((_, k) => <span key={k}>PREVIEW</span>)}
          </div>
        ))}
      </div>
    </div>
  )
}
