import { useCallback, useEffect, useRef, useState } from 'react'
import { toSerializableError } from '../utils/apiErrors'

// Charge des données en lecture seule pour une page.
// `request` doit être stable (défini hors du composant ou via useCallback).
// Si plusieurs appels se croisent, seule la réponse du dernier est gardée.
export default function useFetch(request, { enabled = true } = {}) {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(enabled)

  const lastCall = useRef(0)

  const load = useCallback(async () => {
    const call = ++lastCall.current
    setLoading(true)
    setError(null)
    try {
      const result = await request()
      if (call === lastCall.current) setData(result)
    } catch (requestError) {
      if (call === lastCall.current) setError(toSerializableError(requestError))
    } finally {
      if (call === lastCall.current) setLoading(false)
    }
  }, [request])

  useEffect(() => {
    if (enabled) {
      load()
    }
  }, [enabled, load])

  return { data, error, loading, reload: load }
}
