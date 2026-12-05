'use client'
import { useEffect } from 'react'

export default function useReveal(): void {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target) }
    }), { threshold: 0.15 })
    document.querySelectorAll('.rv,.tile').forEach((el) => io.observe(el))

    const shine = (e: PointerEvent) => {
      const g = (e.target as Element | null)?.closest?.('.glass') as HTMLElement | null
      if (g) {
        const r = g.getBoundingClientRect()
        g.style.setProperty('--x', e.clientX - r.left + 'px')
        g.style.setProperty('--y', e.clientY - r.top + 'px')
      }
    }
    addEventListener('pointermove', shine, { passive: true })
    return () => { io.disconnect(); removeEventListener('pointermove', shine) }
  }, [])
}
