'use client'
import { useRef, useState } from 'react'
import useReveal from '@/hooks/useReveal'
import { music } from '@/config/wedding'
import type { MediaData } from '@/lib/media'
import Gate from './Gate'
import Nav from './Nav'
import Petals from './Petals'
import MusicPlayer from './MusicPlayer'
import Hero from './Hero'
import Blessings from './Blessings'
import ScrollInvite from './ScrollInvite'
import Couple from './Couple'
import SaveTheDate from './SaveTheDate'
import Story from './Story'
import Functions from './Functions'
import Venue from './Venue'
import Gallery from './Gallery'
import Families from './Families'
import Closing from './Closing'

export default function Invitation({ media }: { media: MediaData }) {
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  useReveal()

  const play = () => { audio.current?.play().then(() => setPlaying(true)).catch(() => {}) }
  const toggle = () => {
    if (playing) { audio.current?.pause(); setPlaying(false) } else play()
  }

  return (
    <>
      <audio ref={audio} src={music} loop preload="auto" />
      <Gate onOpen={play} />
      <Nav /><Petals /><MusicPlayer playing={playing} toggle={toggle} />
      <Hero /><Blessings /><ScrollInvite /><Couple images={media.images} /><SaveTheDate />
      <Story images={media.images} /><Functions /><Venue /><Gallery media={media.gallery} /><Families /><Closing />
    </>
  )
}
