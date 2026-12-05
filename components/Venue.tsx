'use client'
import { useEffect, useRef, useState } from 'react'
import { venue } from '@/config/wedding'

export default function Venue() {
  const ref = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { setShow(true); io.disconnect() } }, { rootMargin: '200px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const q = encodeURIComponent(venue.mapQuery)
  return (
    <section id="venue"><div className="wrap"><h2 className="rv">The Venue</h2>
      <div className="glass vn rv"><h3>{venue.name}</h3><p>{venue.address}</p>
        <div id="map" ref={ref}>{show ? <iframe loading="lazy" title="Venue map" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${q}&output=embed`} /> : 'Map loads as you arrive…'}</div>
        <a className="btn" href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noreferrer">Get directions</a>
      </div></div></section>
  )
}
