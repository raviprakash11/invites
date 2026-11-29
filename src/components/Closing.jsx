import { Medal } from './Ornaments.jsx'
import { Rv } from '../hooks.jsx'
export default function Closing({ C }) {
  return (
    <section className="close">
      <Rv><Medal style={{ margin: '0 auto 14px' }} /></Rv>
      <Rv as="h2" style={{ fontSize: 32 }}>We can’t wait to celebrate with you</Rv>
      <Rv as="p" className="serif gold" style={{ fontSize: 22, fontStyle: 'italic' }}>With love, {C.families}</Rv>
      {C.youtube && <a className="btn" style={{ marginTop: 16 }} href={C.youtube} target="_blank" rel="noopener noreferrer">Our song</a>}
    </section>
  )
}
