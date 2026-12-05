interface Props { playing: boolean; toggle: () => void }

export default function MusicPlayer({ playing, toggle }: Props) {
  return (
    <button className={`music ${playing ? 'on' : ''}`} onClick={toggle} aria-label={playing ? 'Pause music' : 'Play music'}>
      {playing ? '♪' : '🔇'}
    </button>
  )
}
