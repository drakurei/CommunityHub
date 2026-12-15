import { describe, expect, it } from 'vitest'
import { computeEarnings } from './earnings'

describe('computeEarnings', () => {
  it('reverse le prix des inscriptions moins 10 % de commission', () => {
    const earnings = computeEarnings([
      { id: 1, price_type: 'payant', price: '20', participants_count: 5, max_participants: 10 },
      { id: 2, price_type: 'gratuit', price: '0', participants_count: 8, max_participants: 8 },
    ])

    expect(earnings.gross).toBe(100)
    expect(earnings.fee).toBe(10)
    expect(earnings.net).toBe(90)
    expect(earnings.paidCount).toBe(1)
    expect(earnings.participants).toBe(13)
    expect(earnings.fillRate).toBeCloseTo(0.75)
  })
})
