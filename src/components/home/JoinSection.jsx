import Button from '../common/Button'
import HomePanel from './HomePanel'

const FACES = [
  { src: '/images/discussion-atelier.webp', position: '30% 40%' },
  { src: '/images/atelier-peinture.webp', position: '45% 30%' },
  { src: '/images/transmission-poterie.webp', position: '30% 30%' },
]

// Invitation finale : un message centré, des photos rondes en éventail.
export default function JoinSection() {
  return (
    <HomePanel tone="rose" labelledBy="join-title">
      <div className="join">
        <div className="join__faces" aria-hidden="true">
          {FACES.map((face) => (
            <img key={face.src} src={face.src} alt="" loading="lazy" style={{ objectPosition: face.position }} />
          ))}
        </div>
        <h2 id="join-title" className="join__title">
          Votre place est déjà prête
        </h2>
        <p className="join__text">Créez votre compte en quelques minutes, comme membre ou comme organisateur.</p>
        <div className="join__actions">
          <Button to="/register">Créer mon compte</Button>
          <Button to="/login" variant="secondary">
            J’ai déjà un compte
          </Button>
        </div>
      </div>
    </HomePanel>
  )
}
