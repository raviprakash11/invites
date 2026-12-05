'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { prefersReducedMotion } from '@/hooks/useReducedMotion'
import { functions as F } from '@/config/wedding'
import type { CSSVars } from '@/types'

export default function Functions() {
  const [cur, setCur] = useState(0)
  const sx = useRef<number | null>(null)
  const timer = useRef<ReturnType<typeof setInterval>>()

  const go = (n: number) => setCur((n + F.length) % F.length)
  const reset = useCallback(() => {
    clearInterval(timer.current)
    if (!prefersReducedMotion()) timer.current = setInterval(() => setCur((c) => (c + 1) % F.length), 4500)
  }, [])
  useEffect(() => { reset(); return () => clearInterval(timer.current) }, [reset])
  const move = (n: number) => { go(n); reset() }

  const style = (i: number): CSSVars => {
    let o = i - cur
    if (o > F.length / 2) o -= F.length
    if (o < -F.length / 2) o += F.length
    const a = Math.abs(o)
    return {
      '--c': F[i].color,
      transform: `translateX(${o * 58}%) translateZ(${-a * 140}px) rotateY(${-o * 28}deg) scale(${1 - a * 0.05})`,
      opacity: a > 2 ? 0 : 1 - a * 0.28,
      zIndex: 10 - a,
      pointerEvents: a ? 'none' : 'auto',
    }
  }

  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    if (sx.current !== null) {
      const d = e.clientX - sx.current
      if (Math.abs(d) > 40) move(cur + (d < 0 ? 1 : -1))
      sx.current = null
    }
  }

  return (
    <section id="funcs"><div className="wrap">
      <h2 className="rv">The Celebrations</h2><p className="sub rv">Swipe through the festivities</p>
      <div id="sl" onPointerDown={(e) => (sx.current = e.clientX)} onPointerUp={onUp}>
        {F.map((f, i) => (
          <div className="glass fc" key={f.name} style={style(i)}>
            <div className="ic">{f.icon}</div><h3>{f.name}</h3>
            <p><b>{f.date}</b> · {f.time}</p><p>{f.place}</p><span className="dr2">{f.dress}</span>
          </div>
        ))}
      </div>
      <div className="ar"><button aria-label="Previous" onClick={() => move(cur - 1)}>‹</button>
        <div className="dots">{F.map((_, i) => <i key={i} className={i === cur ? 'on' : ''} onClick={() => move(i)} />)}</div>
        <button aria-label="Next" onClick={() => move(cur + 1)}>›</button></div>
    </div></section>
  )
}
