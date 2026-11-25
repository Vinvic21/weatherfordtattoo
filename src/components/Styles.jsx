import useReveal from './useReveal.js'
import { styles } from '../data/businessInfo.js'

export default function Styles() {
  const ref = useReveal()
  return (
    <section className="section" id="styles">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">What we do</p>
          <h2>Styles &amp; services</h2>
        </div>
        <ul className="cards reveal" ref={ref}>
          {styles.map((s, i) => (
            <li className="card clay" key={s.title} style={{ '--i': i }}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
