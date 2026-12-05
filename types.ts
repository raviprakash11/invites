import type { CSSProperties } from 'react'
/** React.CSSProperties + CSS custom properties (e.g. { '--c': '#fff' }) */
export type CSSVars = CSSProperties & { [key: `--${string}`]: string | number | undefined }
