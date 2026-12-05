'use client'
import useCountdown from '@/hooks/useCountdown'
import { wedding } from '@/config/wedding'

export default function SaveTheDate() {
  const cd = useCountdown(wedding.dateISO)
  return (
    <section id="date"><div className="wrap">
      <h2 className="rv">Save the Date</h2><p className="sub rv">{wedding.longDate}</p>
      <div className="tiles">{wedding.tiles.map((t, i) => (
        <div className="tile" key={i} style={{ transitionDelay: i * 0.25 + 's' }}><div className="tf">❖</div><div className="tb">{t[0]}<small>{t[1]}</small></div></div>
      ))}</div>
      <div className="cd">{cd.map(([l, n]) => <div className="glass" key={l}><b>{String(n).padStart(2, '0')}</b><span>{l}</span></div>)}</div>
    </div></section>
  )
}
