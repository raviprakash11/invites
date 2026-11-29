export default function Gate({ open, onOpen }) {
  return (
    <div id="gate" className={open ? 'open' : ''} style={{ display: 'flex' }} onClick={onOpen}>
      <div className="fl" style={{ left: -40, top: '8%', background: 'radial-gradient(#fff,#f3d6d1 60%,transparent 70%)' }} />
      <div className="fl" style={{ right: -50, top: '30%', background: 'radial-gradient(#fff,#fff 40%,transparent 70%)' }} />
      <div className="fl" style={{ left: 20, bottom: '6%', background: 'radial-gradient(#fff,#e9b9b2 55%,transparent 70%)' }} />
      <div id="scene">
        <div id="box"><div className="base" /><div id="glow" /><div id="lid"><i className="serif">ॐ</i></div></div>
        <div id="tap" style={{ opacity: open ? 0 : undefined }}>Tap the box to open</div>
      </div>
    </div>
  )
}
