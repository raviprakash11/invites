import Carousel from './Carousel.jsx'
import { Rv } from '../hooks.jsx'
export default function OurStory({ C }) {
  const list = C.photos.length ? C.photos : [null, null, null]
  const items = list.map((p, i) => (
    <div className="card" style={{ padding: 0 }}>
      <div className="ph" style={p ? { '--i': `url(${p})` } : undefined}><span>{C.captions[i % C.captions.length]}</span></div>
    </div>
  ))
  return <section><Rv as="h2">Our Story</Rv><Carousel items={items} /></section>
}
