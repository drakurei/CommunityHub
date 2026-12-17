import { expect, it } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import useFetch from './useFetch'

// Requête dont le test décide quand et comment elle se termine.
function pendingRequest() {
  const request = () => new Promise((resolve, reject) => Object.assign(request, { resolve, reject }))
  return request
}

it('ignore la réponse d’une requête dépassée, réussie ou en erreur', async () => {
  const first = pendingRequest()
  const second = pendingRequest()
  const third = pendingRequest()
  const { result, rerender } = renderHook(({ request }) => useFetch(request), { initialProps: { request: first } })
  rerender({ request: second })
  rerender({ request: third })

  await act(async () => first.resolve('ancienne'))
  expect(result.current).toMatchObject({ data: null, loading: true })

  await act(async () => third.resolve('nouvelle'))
  await act(async () => second.reject(new Error('trop tard')))
  expect(result.current).toMatchObject({ data: 'nouvelle', error: null, loading: false })
})
