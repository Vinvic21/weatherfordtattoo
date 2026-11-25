import { useEffect, useRef, useState } from 'react'
import useReveal from './useReveal.js'
import { gallery } from '../data/businessInfo.js'

export default function Gallery() {
  const ref = useReveal()
  const [active, setActive] = useState(null)
  const closeRef = useRef(null)

  useEffect(() => {
    if (active === null) return
    const onKey = e => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowRight') setActive(a => (a + 1) % gallery.length)
      if (e.key === 'ArrowLeft') setActive(a => (a - 1 + gallery.length) % gallery.length)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [active])

  const item = active !== null ? gallery[active] : null

  return (
    <section className="section" id="gallery">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Portfolio</p>
          <h2>Recent work</h2>
          <p className="sub">Select a piece to view it larger.</p>
        </div>
        <ul className="gallery reveal" ref={ref}>
          {gallery.map((g, i) => (
            <li key={g.src} className={g.wide ? 'wide' : ''}>
              <button type="button" className="clay" onClick={() => setActive(i)} aria-label={`View larger: ${g.alt}`}>
                <img src={g.src} width={g.w} height={g.h} loading="lazy" alt={g.alt} />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {item && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image" onClick={() => setActive(null)}>
          <div className="lb-inner" onClick={e => e.stopPropagation()}>
            <img src={item.src} alt={item.alt} />
            <p>{item.alt}</p>
            <div className="lb-controls">
              <button type="button" className="btn btn-sm" onClick={() => setActive((active - 1 + gallery.length) % gallery.length)}>Previous</button>
              <button type="button" className="btn btn-sm" ref={closeRef} onClick={() => setActive(null)}>Close</button>
              <button type="button" className="btn btn-sm" onClick={() => setActive((active + 1) % gallery.length)}>Next</button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
