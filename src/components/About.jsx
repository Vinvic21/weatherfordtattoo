import useReveal from './useReveal.js'
import { business, whatsappHref } from '../data/businessInfo.js'
import WhatsAppIcon from './WhatsAppIcon.jsx'

export default function About() {
  const ref = useReveal()
  return (
    <section className="section" id="about">
      <div className="container about reveal" ref={ref}>
        <div className="about-text">
          <p className="eyebrow">About the shop</p>
          <h2>Custom tattoo work in Weatherford</h2>
          <p>
            {business.name} is a tattoo shop at {business.street} in {business.city}, Texas. The shop
            is open seven days a week for both walk-ins and custom appointment-based work.
          </p>
          <p>
            Browse the gallery to see a range of black and grey, fine-line, blackwork and colour
            pieces, then book on WhatsApp or stop by to talk through your idea. Piercing is available as well.
          </p>
          <ul className="tags">
            <li className="clay-sm">Tattoos</li>
            <li className="clay-sm">Piercing</li>
            <li className="clay-sm">Walk-ins</li>
            <li className="clay-sm">Custom appointments</li>
          </ul>
          <ol className="book-steps">
            <li><strong>Tap</strong> Book on WhatsApp.</li>
            <li><strong>Send</strong> the message that is already written for you.</li>
            <li><strong>Chat</strong> with the shop to agree your design and date.</li>
          </ol>
          <a className="btn btn-wa" href={whatsappHref} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={20} /> Book on WhatsApp
          </a>
        </div>
        <figure className="about-photo clay">
          <img src="/images/needle-closeup.webp" width="678" height="710" loading="lazy"
               alt="Gloved hand holding a tattoo machine over an ink cap on a work surface" />
        </figure>
      </div>
    </section>
  )
}