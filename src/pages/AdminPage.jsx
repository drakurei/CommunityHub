import { useState } from 'react'
import PageHeader from '../components/common/PageHeader'
import CategoriesPanel from '../components/admin/CategoriesPanel'
import MembersPanel from '../components/admin/MembersPanel'
import '../styles/pages/admin.css'

const TABS = [
  { id: 'members', label: 'Membres', Panel: MembersPanel },
  { id: 'categories', label: 'Catégories', Panel: CategoriesPanel },
]

export default function AdminPage() {
  const [activeId, setActiveId] = useState(TABS[0].id)
  const { Panel } = TABS.find((tab) => tab.id === activeId)

  return (
    <div className="admin">
      <PageHeader eyebrow="Administration" title="Administration" lead="Gérez les statuts des membres et les catégories." />
      <div className="segmented" role="tablist" aria-label="Sections d’administration">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            className="segmented__option"
            aria-selected={tab.id === activeId}
            onClick={() => setActiveId(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <Panel />
    </div>
  )
}
