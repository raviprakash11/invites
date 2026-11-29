export const Defs = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }}><defs>
    <g id="flw"><g fill="#fff" stroke="#e8e0cc" strokeWidth=".8"><circle cx="28" cy="30" r="10" /><circle cx="46" cy="22" r="8" /><circle cx="20" cy="50" r="8" /><circle cx="60" cy="36" r="7" /><circle cx="38" cy="52" r="7" /></g>
      <g fill="#4d7a52"><ellipse cx="70" cy="14" rx="10" ry="4" transform="rotate(20 70 14)" /><ellipse cx="12" cy="72" rx="10" ry="4" transform="rotate(75 12 72)" /><ellipse cx="62" cy="58" rx="9" ry="3.5" transform="rotate(40 62 58)" /></g>
      <g fill="#f6f0f0" stroke="#d8a7a0" strokeWidth="1.2"><circle cx="78" cy="30" r="14" /><circle cx="78" cy="30" r="9" fill="none" /><circle cx="78" cy="30" r="4" fill="none" /></g></g>
    <g id="star"><path d="M50 4 62 30 90 20 80 48 96 62 68 66 66 96 50 76 34 96 32 66 4 62 20 48 10 20 38 30Z" fill="none" stroke="#b8892f" strokeWidth="1.5" /></g>
  </defs></svg>
)
export const Medal = ({ style }) => (
  <div className="medal" style={style}><svg viewBox="0 0 100 100"><use href="#star" /></svg><span className="serif">ॐ</span></div>
)
export const Corners = () => (
  <div id="corners">
    <svg viewBox="0 0 120 120" style={{ left: -26, top: -18, transformOrigin: '0 0' }} data-p=".12"><use href="#flw" /></svg>
    <svg viewBox="0 0 120 120" style={{ right: -26, top: -18, transform: 'scaleX(-1)' }} data-p=".1"><use href="#flw" /></svg>
    <svg viewBox="0 0 120 120" style={{ left: -26, bottom: -18, transform: 'scaleY(-1)' }} data-p="-.1"><use href="#flw" /></svg>
    <svg viewBox="0 0 120 120" style={{ right: -26, bottom: -18, transform: 'scale(-1)' }} data-p="-.12"><use href="#flw" /></svg>
  </div>
)
export const Lanterns = () => (
  <div id="lanterns">{[28, 44, 28].map((h, i) => <div className="ln" key={i}><b style={{ height: h }} /><s /></div>)}</div>
)
