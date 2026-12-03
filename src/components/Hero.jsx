import { directionsHref, whatsappHref } from '../data/businessInfo.js'
import WhatsAppIcon from './WhatsAppIcon.jsx'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true" />
      <span className="blob b1" aria-hidden="true" />
      <span className="blob b2" aria-hidden="true" />
      <div className="container hero-inner">
        <p className="pill clay-sm">Tattoo shop · Weatherford, Texas</p>
        <h1>
          Weatherford
          <span>Tattoo Co.</span>
        </h1>
        <p className="lede">
          Open seven days a week for walk-ins and custom, appointment-based work. Stop by the shop
          or tap Book on WhatsApp to send the shop a ready-made booking message.
        </p>
        <div className="actions">
          <a className="btn btn-wa" href={whatsappHref} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={20} /> Book on WhatsApp
          </a>
          <a className="btn btn-ghost" href={directionsHref} target="_blank" rel="noopener noreferrer">Get directions</a>
        </div>
      </div>
      <a className="scroll-cue clay-sm" href="#about" aria-label="Scroll to about section">↓</a>
    </section>
  )
}