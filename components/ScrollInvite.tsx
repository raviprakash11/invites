'use client'
import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '@/hooks/useReducedMotion'
import { bride, groom, venue } from '@/config/wedding'

export default function ScrollInvite() {
  const sw = useRef<HTMLDivElement>(null)
  const st = useRef<HTMLDivElement>(null)
  const pa = useRef<HTMLDivElement>(null)
  const inn = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const swEl = sw.current, stEl = st.current, paEl = pa.current, innEl = inn.current
    if (!swEl || !stEl || !paEl || !innEl) return
    let tk = false
    const unroll = () => {
      tk = false
      const r = swEl.getBoundingClientRect()
      const p = Math.min(Math.max((-r.top + innerHeight * 0.1) / (r.height - innerHeight), 0), 1)
      paEl.style.maxHeight = p * innEl.scrollHeight + 'px'
    }
    const onS = () => { if (!tk) { tk = true; requestAnimationFrame(unroll) } }
    addEventListener('scroll', onS, { passive: true }); unroll()
    const io = new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { stEl.classList.add('drop'); o.disconnect() } }, { threshold: 0.1 })
    io.observe(swEl)
    return () => { removeEventListener('scroll', onS); io.disconnect() }
  }, [])

  const [p1, p2] = [bride.parents, groom.parents]
  return (
    <div id="sw" ref={sw}><div id="sticky" ref={st}>
      <div className="roll" />
      <div id="parch" ref={pa}><div className="pin" ref={inn}>
        <h3>Shubh Nimantran</h3><div className="x">❖</div>
        <p>{p1[0]} &amp; {p1[1]}<br />together with<br />{p2[0]} &amp; {p2[1]}</p>
        <p>request the honour of your gracious presence and blessings at the wedding of their beloved children</p>
        <p><b>{bride.first}</b> &amp; <b>{groom.first}</b></p>
        <p>on Friday, the twelfth of February, two thousand twenty-seven, at {venue.name}, Jaipur.</p>
        <div className="x">❖</div><p><i>Your presence will make our celebration complete.</i></p>
      </div></div>
      <div className="roll" />
    </div></div>
  )
}
