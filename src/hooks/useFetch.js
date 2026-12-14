import { useCallback, useEffect, useState } from 'react'
import { toSerializableError } from '../utils/apiErrors'

// Charge des données en lecture seule pour une page.
// `request` doit être stable (défini hors du composant ou via useCallback).
export default function useFetch(request, { enabled = true } = {}) {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(enabled)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      setData(await request())
    } catch (requestError) {
      setError(toSerializableError(requestError))
    } finally {
      setLoading(false)
    }
  }, [request])

  useEffect(() => {
    if (enabled) {
      load()
    }
  }, [enabled, load])

  return { data, error, loading, reload: load }
}
