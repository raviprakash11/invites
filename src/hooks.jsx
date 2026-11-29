import { useEffect, useRef, useState } from 'react'
export function useInView(th = 0.2) {
  const ref = useRef(null), [on, set] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && set(true), { threshold: th })
    io.observe(ref.current); return () => io.disconnect()
  }, [th])
  return [ref, on]
}
export function useCountdown(iso) {
  const calc = () => { const s = Math.max(0, Math.floor((new Date(iso) - Date.now()) / 1000)); return `${Math.floor(s / 86400)} days · ${Math.floor(s % 86400 / 3600)} hrs · ${Math.floor(s % 3600 / 60)} min · ${s % 60} sec` }
  const [t, set] = useState(calc)
  useEffect(() => { const id = setInterval(() => set(calc()), 1000); return () => clearInterval(id) }, [iso])
  return t
}
// lanterns swing and corner florals drift with scroll velocity
export function useScrollFx() {
  useEffect(() => {
    let last = 0, sw = 0, tick = false
    const on = () => {
      if (tick) return; tick = true
      requestAnimationFrame(() => {
        const y = scrollY; sw = Math.max(-25, Math.min(25, sw * 0.7 + (y - last) * 0.4)); last = y
        document.querySelectorAll('.ln').forEach((l, i) => (l.style.transform = `rotate(${sw * (i % 2 ? -1 : 1) * 0.5}deg)`))
        document.querySelectorAll('#corners svg').forEach(s => (s.style.translate = `0 ${y * +s.dataset.p * 0.1}px`))
        tick = false
      })
    }
    addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on)
  }, [])
}
// wrapper that blurs-in when scrolled into view
export function Rv({ as: T = 'div', className = '', children, ...r }) {
  const [ref, on] = useInView()
  return <T ref={ref} className={`rv ${on ? 'in' : ''} ${className}`} {...r}>{children}</T>
}
