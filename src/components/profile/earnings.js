import { getEventRevenue, getRegisteredCount, isPaidEvent } from '../../services/eventService'

// Totaux calculés à partir des événements créés par l'utilisateur.
export function computeEarnings(events) {
  const paidEvents = events.filter(isPaidEvent)
  const revenues = paidEvents.map((event) => ({ event, ...getEventRevenue(event) }))
  const sum = (key) => revenues.reduce((total, revenue) => total + revenue[key], 0)

  const withCounts = events.filter((event) => getRegisteredCount(event) !== null && Number(event.max_participants) > 0)
  const fillRate = withCounts.length
    ? withCounts.reduce((total, event) => total + getRegisteredCount(event) / Number(event.max_participants), 0) /
      withCounts.length
    : null

  return {
    revenues,
    eventsCount: events.length,
    paidCount: paidEvents.length,
    participants: events.reduce((total, event) => total + (getRegisteredCount(event) ?? 0), 0),
    fillRate,
    gross: sum('gross'),
    fee: sum('fee'),
    net: sum('net'),
  }
}
