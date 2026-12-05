import { story } from '@/config/wedding'
import type { MediaData } from '@/lib/media'

export default function Story({ images }: { images: MediaData['images'] }) {
  return (
    <section id="story"><div className="wrap">
      <h2 className="rv">Two Hearts, One Journey</h2><p className="sub rv">The moments that led us here</p>
      <div className="tl">{story.map((s) => {
        const src = images[s.photo]
        return (
          <div className="st rv" key={s.title}>
            <div className="fr" style={src ? { backgroundImage: `url(${src})` } : undefined}>{!src && s.icon}</div>
            <div className="cap"><small>{s.when}</small><h3>{s.title}</h3><p>{s.text}</p></div>
          </div>
        )
      })}</div>
    </div></section>
  )
}
