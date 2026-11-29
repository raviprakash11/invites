import { useRef, useState } from 'react'
import { Medal } from './Ornaments.jsx'
import { Rv, useCountdown } from '../hooks.jsx'
import { burst, toast } from '../utils.js'
const MAX = 370
export default function SaveTheDate({ C }) {
  const [off, setOff] = useState(0), [done, setDone] = useState(false)
  const drag = useRef(false), sy = useRef(0), cur = useRef(0), cd = useCountdown(C.dateISO)
  const set = h => { cur.current = h; setOff(h); if (h >= MAX - 4 && !done) { setDone(true); burst() } }
  const animTo = t => { const s = cur.current, t0 = performance.now(); const f = n => { const k = Math.min(1, (n - t0) / 1100); set(s + (t - s) * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f) }; requestAnimationFrame(f) }
  const down = e => { drag.current = true; sy.current = e.clientY - cur.current; e.currentTarget.setPointerCapture(e.pointerId) }
  const move = e => drag.current && set(Math.max(0, Math.min(MAX, e.clientY - sy.current)))
  const up = () => { drag.current = false; if ((cur.current < 20 && !done) || cur.current > 140) animTo(MAX) }
  const addCal = () => {
    const f = d => d.toISOString().replace(/[-:]|\.\d{3}/g, ''), s = new Date(C.dateISO), e = new Date(+s + 36e5 * 3)
    const ics = `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nSUMMARY:Wedding of ${C.groom} & ${C.bride}\r\nDTSTART:${f(s)}\r\nDTEND:${f(e)}\r\nLOCATION:${C.venue}\r\nEND:VEVENT\r\nEND:VCALENDAR`
    const a = document.createElement('a'); a.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics); a.download = 'wedding.ics'; a.click(); toast('Added to your calendar app')
  }
  return (
    <section>
      <Rv as="h2">Save the Date</Rv>
      <div id="rod">
        {off === 0 && <div id="fing">👆</div>}
        <div id="tas" style={{ transform: `translateY(${off}px)` }} onPointerDown={down} onPointerMove={move} onPointerUp={up}><u /><s /></div>
        <div id="scr" className={done ? 'full' : ''} style={{ height: off }}>
          <div className="in">
            <Medal style={{ margin: '0 auto' }} />
            <p className="small">Pheras at {C.pheras}</p><div className="date">{C.dateText}</div>
            <p className="small" style={{ padding: '0 18px' }}>{C.venue}</p>
          </div>
        </div>
      </div>
      <div id="cd">{cd}</div>
      <button className="btn fill" onClick={addCal}>Add to calendar</button>
    </section>
  )
}
