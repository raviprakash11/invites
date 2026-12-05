import Invitation from '@/components/Invitation'
import { getMedia } from '@/lib/media'

export default function Page() {
  const media = getMedia() // server-side: scans public/images & public/videos
  return <Invitation media={media} />
}
