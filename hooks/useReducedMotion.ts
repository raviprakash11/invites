'use client'
import { useEffect, useState } from 'react'

/** Imperative check — safe to call inside event handlers / effects (client only). */
export const prefersReducedMotion = (): boolean =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion:reduce)').matches

/** Hook version — false on the server & first paint (avoids hydration mismatch), then updates. */
export default function useReducedMotion(): boolean {
  const [r, setR] = useState(false)
  useEffect(() => { setR(prefersReducedMotion()) }, [])
  return r
}
