import { useInView, Rv } from '../hooks.jsx'
import { toast } from '../utils.js'
export default function Location({ C }) {
  const [ref, on] = useInView(0.4)
  const copy = () => (navigator.clipboard ? navigator.clipboard.writeText(C.venue) : Promise.reject()).then(() => toast('Address copied')).catch(() => toast('Press and hold the address to copy'))
  return (
    <section>
      <Rv as="h2">Location</Rv>
      <div ref={ref} className={`map ${on ? 'in' : ''}`}>
        <svg viewBox="0 0 300 200"><rect width="300" height="200" fill="#fbf7ec" />
          <g fill="none" stroke="#d9c9a0" strokeWidth="1"><path d="M0 40C60 20 120 70 300 30M0 120C80 100 150 150 300 110M60 0C80 60 40 120 90 200M200 0C180 70 230 120 210 200" /><circle cx="150" cy="100" r="60" /><circle cx="150" cy="100" r="40" /></g>
          <path className="route" d="M20 175C70 150 60 110 120 120S200 130 225 62" />
          <g id="pin" onClick={() => window.open(C.maps, '_blank')}><path d="M225 30c-9 0-14 7-14 14 0 10 14 24 14 24s14-14 14-24c0-7-5-14-14-14z" fill="#b8892f" /><circle cx="225" cy="44" r="5" fill="#fff6c9" /><rect x="222" y="22" width="6" height="4" fill="#8a5f17" /></g>
          <circle cx="20" cy="175" r="5" fill="#0b5d4b" /></svg>
      </div>
      <p className="small" style={{ margin: '12px 0' }}>{C.venue}</p>
      <a className="btn fill" href={C.maps} target="_blank" rel="noopener noreferrer">Get directions</a>
      <button className="btn" onClick={copy}>Copy address</button>
    </section>
  )
}
