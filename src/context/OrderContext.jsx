import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { findItem } from '../data/menu.js'

const OrderContext = createContext(null)
const KEY = 'rayito-bolsa'

// Bolsa de pedido: sólo vive en el navegador (sessionStorage). Sin red.
export function OrderProvider({ children }) {
  const [lines, setLines] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem(KEY)) || [] } catch { return [] }
  })

  useEffect(() => {
    try { sessionStorage.setItem(KEY, JSON.stringify(lines)) } catch { /* sin storage */ }
  }, [lines])

  const api = useMemo(() => {
    const keyOf = (id, option) => (option ? `${id}::${option}` : id)
    const add = (id, option = null) =>
      setLines((prev) => {
        const k = keyOf(id, option)
        const found = prev.find((l) => l.key === k)
        if (found) return prev.map((l) => (l.key === k ? { ...l, qty: l.qty + 1 } : l))
        return [...prev, { key: k, id, option, qty: 1 }]
      })
    const setQty = (key, qty) =>
      setLines((prev) => (qty <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty } : l))))
    const clear = () => setLines([])
    const detailed = lines
      .map((l) => ({ ...l, item: findItem(l.id) }))
      .filter((l) => l.item)
    const count = detailed.reduce((n, l) => n + l.qty, 0)
    const total = detailed.reduce((n, l) => n + l.qty * l.item.price, 0)
    return { lines: detailed, add, setQty, clear, count, total }
  }, [lines])

  return <OrderContext.Provider value={api}>{children}</OrderContext.Provider>
}

export const useOrder = () => useContext(OrderContext)
