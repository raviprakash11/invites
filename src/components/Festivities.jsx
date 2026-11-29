import Carousel from './Carousel.jsx'
import { Rv } from '../hooks.jsx'
export default function Festivities({ C }) {
  const items = C.functions.slice(0, 4).map(f => {
    const dots = `radial-gradient(circle at 30% 60%,${f.col} 0 12px,transparent 13px),radial-gradient(circle at 70% 40%,${f.col} 0 16px,transparent 17px),radial-gradient(circle at 55% 75%,${f.col} 0 10px,transparent 11px)`
    return (
      <div className="card">
        <div className="scn" style={{ background: `${dots},linear-gradient(${f.bg},#fff)` }} />
        <div className="ic">{f.ic}</div><h3>{f.n}</h3>
        <p>{f.d}<br />{f.t}<br />{f.p}</p>
        <div className="dc"><b style={{ background: f.col }} />{f.dc}</div>
      </div>
    )
  })
  return <section><Rv as="h2">Wedding Festivities</Rv><Carousel items={items} /></section>
}
