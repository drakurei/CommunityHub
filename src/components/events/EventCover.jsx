import { useState } from 'react'
import { getCategoryName } from '../../services/eventService'
import { isImageUrl, resizeImage } from '../../services/eventImages'

const TONES = ['coral', 'rose', 'primary']

// Visuel d'un événement : sa photo, ou un aplat avec le nom de la catégorie
// s'il n'y a pas de photo (ou si son adresse ne fonctionne plus).
export default function EventCover({ event, width, className = '', lazy = false }) {
  const [brokenUrl, setBrokenUrl] = useState(null)
  const showImage = isImageUrl(event.image) && event.image !== brokenUrl
  const tone = TONES[Number(event.event_category_id ?? event.id ?? 0) % TONES.length]

  return (
    <div className={`event-cover event-cover--${tone} ${className}`.trim()}>
      {showImage ? (
        <img
          src={resizeImage(event.image, width)}
          alt=""
          loading={lazy ? 'lazy' : undefined}
          onError={() => setBrokenUrl(event.image)}
        />
      ) : (
        <span className="event-cover__category" aria-hidden="true">
          {getCategoryName(event) ?? 'Événement'}
        </span>
      )}
    </div>
  )
}
