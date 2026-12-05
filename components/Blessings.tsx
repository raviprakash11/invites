import { grandparents } from '@/config/wedding'

export default function Blessings() {
  return (
    <section id="bless"><div className="wrap">
      <div className="glass bless rv"><div className="om">ॐ</div><h2>Shri Ganesh Vandana</h2>
        <div className="shloka">वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।<br />निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥</div>
        <p>O Lord Ganesha of the curved trunk, radiant as a million suns, remove every obstacle from our path and bless this union.</p></div>
      <div className="glass bless rv"><h2>With the blessings of our elders</h2>
        <p className="gn">{grandparents.map((g, i) => <span key={i}>{g}<br /></span>)}</p>
        <p>Their love and prayers are the foundation on which this new home will stand.</p></div>
    </div></section>
  )
}
