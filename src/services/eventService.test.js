import { afterEach, describe, expect, it, vi } from 'vitest'
import { api } from './api'
import { getEvents, isRegisteredToEvent, updateEvent } from './eventService'

afterEach(() => vi.restoreAllMocks())

describe('eventService', () => {
  it('envoie event_id pour modifier un événement', async () => {
    const post = vi.spyOn(api, 'post').mockResolvedValue({ success: true, data: {} })
    await updateEvent('14', { name: 'Pain' })

    expect(post).toHaveBeenCalledWith('/events/update.php', { name: 'Pain', event_id: 14 })
  })

  it('cherche le mot-clé sans l’envoyer à l’API, en ignorant accents et majuscules', async () => {
    const get = vi.spyOn(api, 'get').mockResolvedValue({
      success: true,
      data: { events: [{ id: 14, name: 'Week-end pain' }, { id: 15, name: 'Randonnée' }] },
    })

    const events = await getEvents({ q: ' RANDONNEE ', type: 'presentiel', price_type: '' })

    expect(events.map((event) => event.id)).toEqual([15])
    expect(get).toHaveBeenCalledWith('/events/index.php', { type: 'presentiel' })
  })

  it('retrouve une inscription dans la liste de l’utilisateur', async () => {
    vi.spyOn(api, 'get').mockResolvedValue({ success: true, data: { events: [{ id: 14 }] } })

    expect(await isRegisteredToEvent('14', 58)).toBe(true)
    expect(await isRegisteredToEvent('15', 58)).toBe(false)
  })
})
