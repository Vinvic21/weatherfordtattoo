import useReveal from './useReveal.js'

export default function Studio() {
  const ref = useReveal()
  return (
    <section className="section" id="studio">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">The space</p>
          <h2>Inside the shop</h2>
          <p className="sub">Black walls, teal trim and room to talk through your design.</p>
        </div>
        <div className="studio-grid reveal" ref={ref}>
          <figure className="clay">
            <img src="/images/studio-interior.webp" width="1163" height="661" loading="lazy"
                 alt="Inside Weatherford Tattoo Co. with black walls, teal trim, artwork and a tattoo chair" />
          </figure>
        </div>
      </div>
    </section>
  )
}
