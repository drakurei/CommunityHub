export default function PageLoader({ label = 'Chargement' }) {
  return (
    <div className="page-loader" role="status">
      <span className="page-loader__dot" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}
