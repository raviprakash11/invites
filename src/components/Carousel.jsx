import { useRef, useState } from 'react'
// Swipeable looping 3D carousel; one card per swipe
export default function Carousel({ items }) {
  const [cur, setCur] = useState(0), x0 = useRef(null), n = items.length, half = Math.floor(n / 2)
  const up = e => {
    if (x0.current === null) return
    const dx = e.clientX - x0.current; x0.current = null
    if (Math.abs(dx) > 30) setCur(c => (c + (dx < 0 ? 1 : -1) + n) % n)
  }
  return (
    <>
      <div className="car" onPointerDown={e => (x0.current = e.clientX)} onPointerUp={up}>
        {items.map((node, i) => {
          const o = ((i - cur + n + half) % n) - half, a = Math.abs(o)
          return (
            <div key={i} className="cd" style={{
              transform: `translateX(${o * 62}%) translateZ(${-a * 140}px) rotateY(${-o * 28}deg) scale(${a ? 0.85 : 1})`,
              opacity: a > 1 ? 0 : 1, filter: a ? 'blur(2px)' : 'none', zIndex: 9 - a, pointerEvents: a ? 'none' : 'auto'
            }}>{node}</div>
          )
        })}
      </div>
      <div className="dots">{items.map((_, i) => <i key={i} className={i === cur ? 'a' : ''} />)}</div>
    </>
  )
}
