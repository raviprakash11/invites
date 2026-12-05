import { families, baalManuhar } from '@/config/wedding'

export default function Families() {
  return (
    <section id="fam"><div className="wrap"><h2 className="rv">Our Families</h2><p className="sub rv">With love, from all of us</p>
      <div className="fam">{families.map((f) => <div className="glass rv" key={f.name}><h3>{f.name}</h3>{f.members.map((m) => <p key={m}>{m}</p>)}</div>)}</div>
      <p className="bm rv">Baal manuhar: {baalManuhar}<br />“We cannot wait to dance at your wedding!”</p>
    </div></section>
  )
}
