'use client'
import useReducedMotion from '@/hooks/useReducedMotion'
import { bride, groom, hashtag } from '@/config/wedding'

export default function Closing() {
  const reduced = useReducedMotion()
  return (
    <section id="end"><div className="wrap">
      <h2 className="rv">With Hearts Full of Gratitude</h2>
      <p className="rv" style={{ maxWidth: 520, margin: '0 auto 1.2rem', fontFamily: 'var(--serif)', fontSize: '1.3rem' }}>Come, bless the couple with your presence and your love as we begin our forever.</p>
      <div className="names foil" style={{ fontSize: 'clamp(2.4rem,10vw,4.5rem)' }}><span>{bride.first}</span><i>&amp;</i><span>{groom.first}</span></div>
      <div className="tag">{hashtag}</div></div>
      {!reduced && Array.from({ length: 9 }, (_, i) => <i key={i} className="ln2" style={{ left: 5 + i * 11 + '%', animationDuration: 14 + (i % 4) * 3 + 's', animationDelay: -i * 2.2 + 's' }} />)}
    </section>
  )
}
