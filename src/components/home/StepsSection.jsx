import HomeSection from './HomeSection'
import RevealHeading from './RevealHeading'
import { publicAsset } from '../../utils/assets'

const STEPS = [
  {
    title: 'Se retrouver',
    text: 'Les organisateurs proposent ateliers, soirées jeux et sorties, sur place ou en ligne, gratuits ou payants. Il suffit de s’inscrire.',
  },
  {
    title: 'Partager ce que l’on sait',
    text: 'Les membres premium publient leurs compétences avec un tarif journalier. Chacun peut consulter leur profil et les contacter.',
  },
  {
    title: 'Garder le lien',
    text: 'Ajoutez des membres à vos contacts. Une fois la demande acceptée, vous échangez par message privé.',
  },
]

// Fonctionnement : photo et grand titre, puis une liste numérotée en lignes.
export default function StepsSection() {
  return (
    <HomeSection tone="pale" labelledBy="steps-title">
      <p className="section-intro__eyebrow section-intro__eyebrow--center">Comment ça marche</p>

      <div className="steps-head">
        <img
          src={publicAsset('/images/transmission-poterie.webp')}
          alt="Un grand-père apprend à un enfant à tourner un pot en argile"
          loading="lazy"
        />
        <RevealHeading id="steps-title" className="steps-head__title">
          Pourquoi rejoindre CommunityHub ?
        </RevealHeading>
      </div>

      <ol className="steps-rows">
        {STEPS.map((step, index) => (
          <li key={step.title} className="steps-row">
            <div className="steps-row__head">
              <span className="steps-row__number">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="steps-row__title">{step.title}</h3>
            </div>
            <p className="steps-row__text">{step.text}</p>
          </li>
        ))}
      </ol>
    </HomeSection>
  )
}
