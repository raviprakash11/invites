import { useEffect, useRef, useState } from 'react'
import C from './config.js'
import { petals } from './utils.js'
import { useScrollFx } from './hooks.jsx'
import { Defs, Corners, Lanterns } from './components/Ornaments.jsx'
import Loader from './components/Loader.jsx'
import Gate from './components/Gate.jsx'
import Hero from './components/Hero.jsx'
import SaveTheDate from './components/SaveTheDate.jsx'
import Festivities from './components/Festivities.jsx'
import OurStory from './components/OurStory.jsx'
import Reception from './components/Reception.jsx'
import Location from './components/Location.jsx'
import Closing from './components/Closing.jsx'

export default function App() {
  const [ready, setReady] = useState(false), [loaderGone, setLoaderGone] = useState(false)
  const [open, setOpen] = useState(false), [shown, setShown] = useState(false), [gateGone, setGateGone] = useState(false)
  const [playing, setPlaying] = useState(false), audio = useRef(null)
  useScrollFx()

  // preload fonts, photos and music behind the loader
  useEffect(() => {
    const jobs = [document.fonts.ready, new Promise(r => setTimeout(r, 1600))]
    C.photos.forEach(src => jobs.push(new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = src })))
    if (C.audio) {
      const a = (audio.current = new Audio(C.audio)); a.loop = true; a.volume = 0; a.preload = 'auto'
      jobs.push(new Promise(r => { a.addEventListener('canplaythrough', r, { once: true }); setTimeout(r, 6000) }))
    }
    Promise.all(jobs).then(() => { setReady(true); setTimeout(() => setLoaderGone(true), 800) })
  }, [])

  const openBox = () => {
    if (open) return
    setOpen(true)
    setTimeout(() => {
      setShown(true); document.body.classList.remove('lock'); petals(26)
      const a = audio.current
      if (a) a.play().then(() => { setPlaying(true); let v = 0; const t = setInterval(() => { v = Math.min(0.5, v + 0.02); a.volume = v; if (v >= 0.5) clearInterval(t) }, 120) }).catch(() => {})
    }, 1800)
    setTimeout(() => setGateGone(true), 3200)
  }
  const toggleMusic = () => { const a = audio.current; if (a.paused) { a.play(); setPlaying(true) } else { a.pause(); setPlaying(false) } }

  return (
    <>
      <div id="bg" /><Defs />
      {!loaderGone && <Loader hide={ready} />}
      {ready && !gateGone && <Gate open={open} onOpen={openBox} />}
      <Corners /><Lanterns />
      {C.audio && shown && <button id="music" style={{ display: 'block' }} onClick={toggleMusic} aria-label="Music">{playing ? '❚❚' : '♪'}</button>}
      <div id="toast" />
      <main className={shown ? 'on' : ''}>
        <Hero C={C} typing={shown} />
        <SaveTheDate C={C} />
        <Festivities C={C} />
        <OurStory C={C} />
        <Reception C={C} />
        <Location C={C} />
        <Closing C={C} />
      </main>
    </>
  )
}
