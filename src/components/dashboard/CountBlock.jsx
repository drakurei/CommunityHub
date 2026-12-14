import { useCallback } from 'react'
import DashboardBlock from './DashboardBlock'
import useFetch from '../../hooks/useFetch'

const countItems = (list) => list.length

// Bloc réduit à un chiffre : `count` transforme la liste reçue en nombre.
export default function CountBlock({ title, fetchList, count = countItems, label, link, linkLabel }) {
  const request = useCallback(async () => count(await fetchList()), [fetchList, count])
  const state = useFetch(request)

  return (
    <DashboardBlock title={title} link={link} linkLabel={linkLabel} state={state}>
      <p className="dash-count">
        <span className="dash-count__number">{state.data}</span> {label(state.data)}
      </p>
    </DashboardBlock>
  )
}
