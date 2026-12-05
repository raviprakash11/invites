# Aanya & Vihaan · Wedding Invitation (Next.js + TypeScript)

## Run
```
npm install
npm run dev        # http://localhost:3000
npm run build && npm start     # production
EXPORT=1 npm run build         # fully static site in /out (Netlify / GitHub Pages / S3)
```
Deploys to Vercel with zero config.

## Where everything goes
```
public/
├─ audio/invitation_bgm.mp3        background song (plays when the doors are tapped)
├─ videos/                         drop .mp4 / .webm here → appear in the Gallery
└─ images/
   ├─ bride.jpg  groom.jpg         name them exactly like this (any sub-folder of images/)
   ├─ story/story-1.jpg … story-6.jpg
   └─ gallery/                     any number of photos, shown in filename order
config/wedding.ts                  ALL names, dates, functions, story text, families
lib/media.ts                       (server) auto-finds your photos/videos, no code changes needed
components/                        one .tsx file per section; Invitation.tsx wires them together
hooks/                             countdown, scroll-reveal, reduced-motion
styles/                            SCSS theme (imported once in app/layout.tsx)
```
Missing photo? A tasteful placeholder is shown, so the page is never blank.
Tip: keep photos under ~400 KB each and videos under ~20 MB for fast phones.
