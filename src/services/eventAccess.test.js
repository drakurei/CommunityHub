import { describe, expect, it } from 'vitest'
import { canEditEvent } from './eventService'

const event = { id: 5, creator_id: 7 }

describe('canEditEvent', () => {
  it('autorise le créateur', () => {
    expect(canEditEvent(event, { id: 7, user_status_id: 2 })).toBe(true)
  })

  it('autorise un administrateur', () => {
    expect(canEditEvent(event, { id: 1, user_status_id: 3 })).toBe(true)
  })

  it('refuse un autre membre et un visiteur', () => {
    expect(canEditEvent(event, { id: 8, user_status_id: 2 })).toBe(false)
    expect(canEditEvent(event, null)).toBe(false)
  })
})
