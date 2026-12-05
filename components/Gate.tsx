'use client'
import { useState } from 'react'

export default function Gate({ onOpen }: { onOpen: () => void }) {
  const [open, setOpen] = useState(false)
  return (
    <div id="gate" className={open ? 'open' : ''}>
      <div className="door dl" /><div className="door dr" />
      <button id="seal" aria-label="Open the invitation" onClick={() => { setOpen(true); onOpen() }}>A&amp;V<span>TAP TO OPEN</span></button>
      <div className="hint">The palace doors await you</div>
    </div>
  )
}
