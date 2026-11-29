export function petals(n) {
  for (let i = 0; i < n; i++) {
    const p = document.createElement('i')
    p.className = 'petal'
    p.style.cssText = `left:${Math.random() * 100}vw;background:${i % 2 ? '#fff' : '#e9b9b2'};--dx:${Math.random() * 120 - 60}px;animation-duration:${4 + Math.random() * 4}s;animation-delay:${Math.random() * 2}s`
    document.body.appendChild(p)
    setTimeout(() => p.remove(), 9000)
  }
}
export function burst() {
  petals(18)
  const b = document.createElement('div'); b.id = 'burst'
  for (let i = 0; i < 26; i++) {
    const d = document.createElement('i'), a = Math.random() * 6.28, r = 80 + Math.random() * 120
    d.style.cssText = `--x:${Math.cos(a) * r}px;--y:${Math.sin(a) * r}px`
    b.appendChild(d)
  }
  document.body.appendChild(b); setTimeout(() => b.remove(), 1500)
}
export function toast(t) {
  const e = document.getElementById('toast'); if (!e) return
  e.textContent = t; e.style.opacity = 1; setTimeout(() => (e.style.opacity = 0), 1800)
}
