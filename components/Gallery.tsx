'use client'
import { useEffect, useRef, useState } from 'react'
import type { TouchEvent } from 'react'
import { galleryPlaceholders } from '@/config/wedding'
import type { GalleryItem } from '@/lib/media'
import type { CSSVars } from '@/types'

export default function Gallery({ media }: { media: GalleryItem[] }) {
  const items = media.length ? media : galleryPlaceholders
  const n = items.length
  const [i, setI] = useState<number | null>(null)
  const tx = useRef(0)

  useEffect(() => {
    if (i === null) return
    const step = (d: number) => setI((x) => (x === null ? x : (x + d + n) % n))
    const k = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'Escape') setI(null)
    }
    addEventListener('keydown', k)
    return () => removeEventListener('keydown', k)
  }, [i === null, n]) // eslint-disable-line react-hooks/exhaustive-deps

  const step = (d: number) => setI((x) => (x === null ? x : (x + d + n) % n))
  const it = i !== null ? items[i] : null
  const onEnd = (e: TouchEvent) => { const d = e.changedTouches[0].clientX - tx.current; if (Math.abs(d) > 40) step(d < 0 ? 1 : -1) }

  return (
    <section id="gallery"><div className="wrap"><h2 className="rv">Gallery</h2><p className="sub rv">Glimpses of our story</p>
      <div className="gal">{items.map((m, k) => {
        const style: CSSVars = m.type === 'image'
          ? { '--bg': `url(${m.src})`, backgroundImage: `url(${m.src})` }
          : { background: m.type === 'placeholder' ? m.gradient : '#2b0610' }
        return (
          <button className="gt" key={k} onClick={() => setI(k)} style={style}>
            {m.type === 'video' ? '▶ Our film' : m.type === 'placeholder' ? m.label : ''}
          </button>
        )
      })}</div>
      <div id="lb" className={it ? 'on' : ''} onTouchStart={(e) => (tx.current = e.touches[0].clientX)} onTouchEnd={onEnd}>
        <button className="lx" aria-label="Close" onClick={() => setI(null)}>✕</button>
        <button className="lp" aria-label="Previous" onClick={() => step(-1)}>‹</button>
        {it && <div id="lbi" style={it.type === 'placeholder' ? { background: it.gradient } : { border: 0, padding: 0, aspectRatio: 'auto', width: 'auto' }}>
          {it.type === 'image' && /* eslint-disable-next-line @next/next/no-img-element */ <img src={it.src} alt="" />}
          {it.type === 'video' && <video src={it.src} controls autoPlay playsInline />}
          {it.type === 'placeholder' && it.label}
        </div>}
        <button className="ln" aria-label="Next" onClick={() => step(1)}>›</button>
      </div>
    </div></section>
  )
}
