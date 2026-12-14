import PageHeader from '../components/common/PageHeader'
import ContactForm from '../components/contact-form/ContactForm'
import '../styles/pages/contact.css'

export default function ContactPage() {
  return (
    <div className="page">
      <div className="page-container contact">
        <PageHeader eyebrow="Contact" title="Nous contacter" lead="Une question sur CommunityHub ? Écrivez-nous." />
        <ContactForm />
      </div>
    </div>
  )
}
