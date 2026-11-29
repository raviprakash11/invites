import { Rv } from '../hooks.jsx'
export default function Reception({ C }) {
  const r = C.functions[4]
  return (
    <section>
      <Rv className="rec">
        <h2 className="serif" style={{ fontSize: 36 }}>Grand Reception</h2>
        <p style={{ fontSize: 15, lineHeight: 1.7 }}>{r.d} · {r.t}<br />{r.p}<br />Dress: {r.dc}</p>
        {Array.from({ length: 14 }, (_, i) => <i key={i} className="sp" style={{ left: `${(i * 37) % 95}%`, top: `${(i * 53) % 95}%`, animationDelay: `${(i % 6) * 0.4}s` }} />)}
        <svg viewBox="0 0 120 120" style={{ left: -14 }}><use href="#flw" /></svg>
        <svg viewBox="0 0 120 120" style={{ right: -14, transform: 'scaleX(-1)' }}><use href="#flw" /></svg>
      </Rv>
    </section>
  )
}
