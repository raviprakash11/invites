import { bride, groom, type Person } from '@/config/wedding'
import type { MediaData } from '@/lib/media'

function Card({ p, rel, images }: { p: Person; rel: string; images: MediaData['images'] }) {
  const src = images[p.photo]
  return (
    <div className="glass pc rv">
      <div className="ph" style={src ? { backgroundImage: `url(${src})` } : undefined}>{!src && p.first[0]}</div>
      <h3>{p.full}</h3><small>{rel}</small><p>{p.parents[0]} &amp;<br />{p.parents[1]}</p>
    </div>
  )
}

export default function Couple({ images }: { images: MediaData['images'] }) {
  return (
    <section id="couple"><div className="wrap">
      <h2 className="rv">The Bride &amp; The Groom</h2><p className="sub rv">Two families, one beautiful beginning</p>
      <div className="pair"><Card p={bride} rel="daughter of" images={images} /><Card p={groom} rel="son of" images={images} /></div>
    </div></section>
  )
}
