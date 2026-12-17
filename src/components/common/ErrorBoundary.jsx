import { Component } from 'react'
import Button from './Button'
import Notice from './Notice'

// Attrape une erreur d'affichage, par exemple une page qui n'a pas pu être
// téléchargée, pour ne pas laisser un écran blanc.
// Quand `resetKey` change (nouvelle adresse), on réessaie d'afficher le contenu.
// React n'offre cette fonction qu'aux composants écrits sous forme de classe.
export default class ErrorBoundary extends Component {
  state = { hasError: false, resetKey: this.props.resetKey }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  static getDerivedStateFromProps({ resetKey }, state) {
    return resetKey === state.resetKey ? null : { hasError: false, resetKey }
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <div className="page">
        <div className="page-container page-error">
          <Notice type="error">
            Cette page n’a pas pu s’afficher. Vérifiez votre connexion internet, puis rechargez la page.
          </Notice>
          <Button onClick={() => window.location.reload()}>Recharger la page</Button>
        </div>
      </div>
    )
  }
}
