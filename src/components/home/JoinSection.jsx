import Button from '../common/Button'
import HomeSection from './HomeSection'
import RevealHeading from './RevealHeading'
import { publicAsset } from '../../utils/assets'

// Invitation finale : titre centré, puis un cadre clair avec photo et actions.
export default function JoinSection() {
  return (
    <HomeSection tone="rose" labelledBy="join-title">
      <header className="section-intro">
        <RevealHeading id="join-title" className="section-intro__title">
          Votre place est déjà prête
        </RevealHeading>
        <p className="section-intro__lead section-intro__lead--mono">Inscription gratuite, en quelques minutes</p>
      </header>

      <div className="join-frame">
        <img
          src={publicAsset('/images/discussion-atelier.webp')}
          alt="Des participants échangent autour d'une table pendant un atelier"
          loading="lazy"
        />
        <div className="join-frame__body">
          <p>Créez votre compte pour rejoindre la communauté. Vous pourrez ensuite devenir organisateur et proposer vos événements.</p>
          <div className="join-frame__actions">
            <Button to="/register" block>
              Créer mon compte
            </Button>
            <Button to="/login" variant="secondary" block>
              J’ai déjà un compte
            </Button>
          </div>
        </div>
      </div>
    </HomeSection>
  )
}
