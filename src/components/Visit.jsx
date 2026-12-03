import useReveal from './useReveal.js'
import { business, directionsHref, whatsappHref } from '../data/businessInfo.js'
import WhatsAppIcon from './WhatsAppIcon.jsx'

export default function Visit() {
  const ref = useReveal()
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', timeZone: 'America/Chicago' })
  return (
    <section className="section" id="visit">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Visit &amp; contact</p>
          <h2>Come see us</h2>
        </div>
        <div className="visit-grid reveal" ref={ref}>
          <div className="clay info">
            <h3>Location</h3>
            <address>
              {business.name}<br />
              {business.street}<br />
              {business.city}, {business.region} {business.postalCode}
            </address>
            <p><a className="link" href={directionsHref} target="_blank" rel="noopener noreferrer">Get directions on Google Maps</a></p>
            <h3>Book an appointment</h3>
            <p className="muted">Open seven days a week for walk-ins and custom appointment-based work. To book, tap the button and send the message that is already written for you.</p>
            <div className="actions">
              <a className="btn btn-wa btn-sm" href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={18} /> Book on WhatsApp
              </a>
              <a className="btn btn-sm" href={business.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
            </div>
          </div>
          <div className="clay info">
            <h3>Opening hours</h3>
            <table className="hours">
              <caption className="sr-only">Opening hours</caption>
              <tbody>
                {business.hours.map(h => (
                  <tr key={h.day} className={h.day === today ? 'today' : ''}>
                    <th scope="row">{h.day}</th>
                    <td>{h.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="muted">Hours can differ on public holidays. Please message us on WhatsApp to confirm.</p>
          </div>
        </div>
      </div>
    </section>
  )
}