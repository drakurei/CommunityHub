import { CalendarHeart, Lightbulb, MessagesSquare } from 'lucide-react'
import HomePanel from './HomePanel'

const STEPS = [
  {
    icon: CalendarHeart,
    title: 'Se retrouver',
    text: 'Les organisateurs proposent ateliers, soirées jeux et sorties, sur place ou en ligne, gratuits ou payants. Il suffit de s’inscrire.',
  },
  {
    icon: Lightbulb,
    title: 'Partager ce que l’on sait',
    text: 'Les membres premium publient leurs compétences avec un tarif journalier. Chacun peut consulter leur profil.',
  },
  {
    icon: MessagesSquare,
    title: 'Garder le lien',
    text: 'Ajoutez des membres à vos contacts. Une fois la demande acceptée, vous échangez par message privé.',
  },
]

// Fonctionnement : un parcours en trois étapes sur fond sombre, à côté d'une photo.
export default function StepsSection() {
  return (
    <HomePanel tone="dark" labelledBy="steps-title">
      <div className="steps">
        <div>
          <p className="panel-eyebrow">Comment ça marche</p>
          <h2 id="steps-title" className="panel-title">
            Trois façons de faire vivre la communauté
          </h2>
          <ol className="steps__list">
            {STEPS.map(({ icon: Icon, title, text }, index) => (
              <li key={title} className="step">
                <span className="step__marker" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="step__title">
                    <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                    {title}
                  </h3>
                  <p className="step__text">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <figure className="steps__figure">
          <img
            src="/images/transmission-poterie.webp"
            alt="Un grand-père apprend à un enfant à tourner un pot en argile"
            loading="lazy"
          />
          <figcaption>Transmettre un savoir-faire, d’une génération à l’autre</figcaption>
        </figure>
      </div>
    </HomePanel>
  )
}
