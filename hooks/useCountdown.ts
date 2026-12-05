'use client'
import { useEffect, useState } from 'react'

export type Countdown = [label: string, value: number][]

const calc = (iso: string): Countdown => {
  const d = Math.max(new Date(iso).getTime() - Date.now(), 0) / 1000
  return [['Days', Math.floor(d / 86400)], ['Hours', Math.floor((d % 86400) / 3600)], ['Minutes', Math.floor((d % 3600) / 60)], ['Seconds', Math.floor(d % 60)]]
}

export default function useCountdown(iso: string): Countdown {
  // Zeros on the server → no hydration mismatch (the clock starts ticking right after mount)
  const [v, setV] = useState<Countdown>([['Days', 0], ['Hours', 0], ['Minutes', 0], ['Seconds', 0]])
  useEffect(() => {
    setV(calc(iso))
    const t = setInterval(() => setV(calc(iso)), 1000)
    return () => clearInterval(t)
  }, [iso])
  return v
}
