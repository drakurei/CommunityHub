import { useState } from 'react'
import { ImageOff } from 'lucide-react'
import FormField from '../forms/FormField'
import { findEventImage, isImageUrl, resizeImage, sortImagesForCategory } from '../../services/eventImages'

// Choix de la photo d'un événement : une photo proposée, ou l'adresse
// d'une image déjà en ligne. L'API ne permet pas d'envoyer un fichier.
export default function EventImagePicker({ value, onChange, categoryName, error }) {
  const [brokenUrl, setBrokenUrl] = useState(null)
  const customUrl = findEventImage(value) ? '' : value
  const isBroken = Boolean(value) && value === brokenUrl

  return (
    <div className="image-picker field--full">
      <fieldset className="image-picker__choices">
        <legend className="field__label">
          Photo <span className="field__optional">(facultatif)</span>
        </legend>
        <div className="image-picker__grid">
          <label className="image-picker__option image-picker__option--none">
            <input type="radio" name="event-image" checked={!value} onChange={() => onChange('')} />
            <ImageOff size={18} strokeWidth={1.75} aria-hidden="true" />
            Sans photo
          </label>
          {sortImagesForCategory(categoryName).map((image) => (
            <label key={image.url} className="image-picker__option">
              <input
                type="radio"
                name="event-image"
                checked={value === image.url}
                onChange={() => onChange(image.url)}
              />
              <img src={resizeImage(image.url, 320)} alt={image.label} loading="lazy" />
            </label>
          ))}
        </div>
      </fieldset>

      <FormField
        label="Ou l’adresse de votre image"
        error={error ?? (isBroken ? { message: 'Cette adresse ne mène pas à une image.' } : undefined)}
        hint="Le lien direct d’une image déjà en ligne, qui commence par https://"
      >
        {(props) => (
          <input
            {...props}
            type="url"
            placeholder="https://…"
            value={customUrl}
            onChange={(changeEvent) => onChange(changeEvent.target.value)}
          />
        )}
      </FormField>

      {isImageUrl(customUrl) && !isBroken && (
        <img
          className="image-picker__preview"
          src={customUrl.trim()}
          alt="Aperçu de votre image"
          onError={() => setBrokenUrl(value)}
        />
      )}
    </div>
  )
}
