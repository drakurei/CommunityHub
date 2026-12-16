import { useState } from 'react'
import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import EventImagePicker from './EventImagePicker'
import { EVENT_IMAGES, resizeImage, sortImagesForCategory } from '../../services/eventImages'

function Picker() {
  const [value, setValue] = useState('')
  return (
    <>
      <EventImagePicker value={value} onChange={setValue} categoryName="Sport" />
      <output>{value}</output>
    </>
  )
}

describe('EventImagePicker', () => {
  it('propose d’abord les photos de la catégorie', () => {
    expect(sortImagesForCategory('sport')[0].theme).toBe('Sport')
    expect(sortImagesForCategory('Autre')).toEqual(EVENT_IMAGES)
  })

  it('choisit une photo proposée, puis la retire', async () => {
    render(<Picker />)
    await userEvent.click(screen.getByRole('radio', { name: EVENT_IMAGES[0].label }))
    expect(screen.getByRole('status')).toHaveTextContent(EVENT_IMAGES[0].url)

    await userEvent.click(screen.getByRole('radio', { name: 'Sans photo' }))
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })

  it('signale une adresse qui ne mène pas à une image', () => {
    render(<Picker />)
    fireEvent.change(screen.getByLabelText(/adresse de votre image/), { target: { value: 'https://exemple.fr/page' } })
    fireEvent.error(screen.getByAltText('Aperçu de votre image'))

    expect(screen.getByText('Cette adresse ne mène pas à une image.')).toBeInTheDocument()
  })

  it('ne redimensionne que les photos Unsplash', () => {
    expect(resizeImage(EVENT_IMAGES[0].url, 640)).toContain('w=640')
    expect(resizeImage('https://exemple.fr/photo.jpg?w=10', 640)).toBe('https://exemple.fr/photo.jpg?w=10')
  })
})
