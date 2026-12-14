import BrandMark from '../layout/BrandMark'

// Mise en page des écrans de connexion et d'inscription :
// un panneau d'accueil à gauche, le formulaire à droite.
export default function AuthLayout({ title, intro, asideTitle, asideItems, children }) {
  return (
    <div className="auth-page page-container">
      <aside className="auth-aside">
        <BrandMark />
        <p className="auth-aside__title">{asideTitle}</p>
        <ul className="auth-aside__list">
          {asideItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </aside>

      <section className="auth-panel">
        <h1 className="auth-panel__title">{title}</h1>
        {intro && <p className="auth-panel__intro">{intro}</p>}
        {children}
      </section>
    </div>
  )
}
