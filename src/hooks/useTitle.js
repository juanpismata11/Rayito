import { useEffect } from 'react'

export default function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Rayito Buena Vida Café` : 'Rayito · Buena vida café — León'
  }, [title])
}
