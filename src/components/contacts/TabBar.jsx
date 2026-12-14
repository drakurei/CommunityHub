import '../../styles/pages/contacts.css'

// Onglets simples : `tabs` = [{ id, label, count }]
export default function TabBar({ tabs, active, onChange, label }) {
  return (
    <div className="tab-bar" role="tablist" aria-label={label}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={active === tab.id}
          className="tab-bar__tab"
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
          {tab.count !== undefined && <span className="tab-bar__count">{tab.count}</span>}
        </button>
      ))}
    </div>
  )
}
