// SERVER-ONLY: auto-discovers everything you drop into public/images and public/videos.
// Runs at build/request time inside a Server Component, so no code changes are needed when you add photos.
import fs from 'node:fs'
import path from 'node:path'

export interface ImageItem { type: 'image'; src: string }
export interface VideoItem { type: 'video'; src: string }
export type GalleryItem = ImageItem | VideoItem

export interface MediaData {
  /** file base-name (e.g. "bride") -> public URL */
  images: Record<string, string>
  gallery: GalleryItem[]
}

const IMG = /\.(jpe?g|png|webp|avif)$/i
const VID = /\.(mp4|webm|mov)$/i
const pub = path.join(process.cwd(), 'public')

function walk(dir: string): string[] {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name)
    return e.isDirectory() ? walk(p) : [p]
  })
}
const url = (abs: string) => '/' + path.relative(pub, abs).split(path.sep).map(encodeURIComponent).join('/')
const base = (p: string) => path.basename(p).replace(/\.\w+$/, '')

export function getMedia(): MediaData {
  const imgFiles = walk(path.join(pub, 'images')).filter((f) => IMG.test(f)).sort()
  const vidFiles = walk(path.join(pub, 'videos')).filter((f) => VID.test(f)).sort()

  const images: Record<string, string> = {}
  imgFiles.forEach((f) => { images[base(f)] ??= url(f) })

  const gallery: GalleryItem[] = [
    ...imgFiles.filter((f) => f.split(path.sep).includes('gallery')).map((f): GalleryItem => ({ type: 'image', src: url(f) })),
    ...vidFiles.map((f): GalleryItem => ({ type: 'video', src: url(f) })),
  ]
  return { images, gallery }
}
