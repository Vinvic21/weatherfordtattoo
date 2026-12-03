import { business, fullAddress, whatsappHref } from '../data/businessInfo.js'
import WhatsAppIcon from './WhatsAppIcon.jsx'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container foot clay">
        <div>
          <strong>{business.name}</strong>
          <address>{fullAddress}</address>
          <a className="link" href={whatsappHref} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={16} /> Book on WhatsApp</a>
        </div>
        <ul className="foot-links">
          <li><a href="#about">About</a></li>
          <li><a href="#styles">Styles</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#visit">Visit</a></li>
          <li><a href={business.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
        </ul>
        <p className="copy">© {new Date().getFullYear()} {business.name}</p>
      </div>
    </footer>
  )
}