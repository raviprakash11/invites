import { Medal } from './Ornaments.jsx'
const Typed = ({ text, delay }) => [...text].map((c, i) => <span key={i} style={{ animationDelay: `${delay + i * 0.07}s` }}>{c === ' ' ? '\u00a0' : c}</span>)
export default function Hero({ C, typing }) {
  return (
    <section className="p1">
      <div className="frame"><div id="hero" style={C.photos[0] ? { backgroundImage: `url(${C.photos[0]})` } : undefined} /></div>
      <Medal />
      <p className="small">Together with their families</p>
      <div className="name">{typing && <Typed text={C.groom} delay={0.8} />}</div>
      <p className="small">{C.groomParents}</p>
      <div className="amp">&amp;</div>
      <div className="name">{typing && <Typed text={C.bride} delay={2.2} />}</div>
      <p className="small">{C.brideParents}</p>
      <p className="small" style={{ marginTop: 6 }}>invite you to bless the wedding of<br />their beloved children</p>
      <div className="arrow" />
    </section>
  )
}
