'use client'
import { useEffect, useRef } from 'react'
import type { PointerEvent } from 'react'
import { prefersReducedMotion } from '@/hooks/useReducedMotion'
import { bride, groom, wedding } from '@/config/wedding'

interface Spark { x: number; y: number; vx: number; vy: number; l: number; c: string }

export default function Hero() {
  const cv = useRef<HTMLCanvasElement>(null)
  const ps = useRef<Spark[]>([])
  const run = useRef(false)

  useEffect(() => {
    const c = cv.current
    if (!c) return
    const f = () => { c.width = c.offsetWidth; c.height = c.offsetHeight }
    f(); addEventListener('resize', f)
    return () => removeEventListener('resize', f)
  }, [])

  const tick = () => {
    const c = cv.current
    if (!c) return
    const cx = c.getContext('2d')!
    cx.clearRect(0, 0, c.width, c.height)
    ps.current = ps.current.filter((p) => p.l > 0)
    ps.current.forEach((p) => {
      p.x += p.vx; p.y += p.vy; p.vy += 0.04; p.vx *= 0.985; p.l -= 0.014
      cx.globalAlpha = Math.max(p.l, 0); cx.fillStyle = p.c; cx.fillRect(p.x, p.y, 3, 3)
    })
    cx.globalAlpha = 1
    if (ps.current.length) requestAnimationFrame(tick); else run.current = false
  }

  const boom = (e: PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion() || !cv.current) return
    const r = cv.current.getBoundingClientRect()
    const x = e.clientX - r.left, y = e.clientY - r.top, h = Math.random() * 40 + 30
    for (let i = 0; i < 46; i++) {
      const a = (Math.PI * 2 * i) / 46, s = 1.5 + Math.random() * 3
      ps.current.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: 1, c: `hsl(${h + Math.random() * 20},95%,${55 + Math.random() * 15}%)` })
    }
    if (!run.current) { run.current = true; requestAnimationFrame(tick) }
  }

  return (
    <section id="hero" onPointerDown={boom}>
      <canvas id="fw" ref={cv} /><div className="toran" />
      <span className="ele e1">🐘</span><span className="ele e2">🐘</span>
      <div className="hero-in">
        <div className="shubh">॥ शुभ विवाह ॥</div>
        <div className="names foil"><span>{bride.first}</span><i>&amp;</i><span>{groom.first}</span></div>
        <div className="when">{wedding.dateText}</div>
        <div className="tap">Tap the sky to light a firework</div>
      </div>
    </section>
  )
}
