'use client'
import { useEffect, useState } from 'react'
import useReducedMotion from '@/hooks/useReducedMotion'

interface Petal { l: number; d: number; o: number }

export default function Petals() {
  const reduced = useReducedMotion()
  const [items, setItems] = useState<Petal[]>([])
  // Random values are generated after mount so server & client HTML always match
  useEffect(() => {
    setItems(Array.from({ length: innerWidth < 600 ? 7 : 12 }, () => ({ l: Math.random() * 100, d: 12 + Math.random() * 10, o: -Math.random() * 20 })))
  }, [])
  if (reduced) return null
  return <>{items.map((p, i) => <i key={i} className="petal" style={{ left: p.l + '%', animationDuration: p.d + 's', animationDelay: p.o + 's' }} />)}</>
}
