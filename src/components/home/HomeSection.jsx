// Section pleine largeur de l'accueil : une teinte de fond et des repères
// en croix dans les coins, à la manière d'un plan.
export default function HomeSection({ tone, labelledBy, className = '', children }) {
  return (
    <section className={`home-section home-section--${tone} ${className}`} aria-labelledby={labelledBy}>
      <span className="home-section__marks" aria-hidden="true" />
      <div className="page-container">{children}</div>
    </section>
  )
}
