import useReveal from './useReveal.js'
import { business } from '../data/businessInfo.js'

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
            pieces, then call or stop by to talk through your idea. Piercing is available as well.
          </p>
          <ul className="tags">
            <li className="clay-sm">Tattoos</li>
            <li className="clay-sm">Piercing</li>
            <li className="clay-sm">Walk-ins</li>
            <li className="clay-sm">Custom appointments</li>
          </ul>
        </div>
        <figure className="about-photo clay">
          <img src="/images/needle-closeup.webp" width="678" height="710" loading="lazy"
               alt="Gloved hand holding a tattoo machine over an ink cap on a work surface" />
        </figure>
      </div>
    </section>
  )
}
