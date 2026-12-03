import { whatsappHref } from '../data/businessInfo.js'
import WhatsAppIcon from './WhatsAppIcon.jsx'

// Sticky booking button, fixed bottom-right. Rendered once in App so it shows on every section.
export default function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book on WhatsApp"
    >
      <span className="wa-float-label">Book on WhatsApp</span>
      <span className="wa-float-icon">
        <WhatsAppIcon size={30} />
      </span>
    </a>
  )
}