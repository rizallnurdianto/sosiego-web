export function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <div className="section-head cream">
        <div>
          <p className="section-kicker">Life at Sosiego</p>
          <h2>
            Good coffee,
            <br />
            <em>wherever you are.</em>
          </h2>
        </div>
        <p>A little look into our evenings: fresh pours, familiar faces, and an open seat waiting for you.</p>
      </div>
      <div className="gallery-grid">
        <img className="g1" src="/assets/place/tent-lights.webp" alt="Seats under tents with warm string lights" loading="lazy" />
        <img className="g2" src="/assets/place/truck-setup.webp" alt="The Sosiego team setting up at the truck" loading="lazy" />
        <img
          className="g3"
          src="/assets/place/evening-seats.webp"
          alt="Friends relaxing on camp chairs in the early evening"
          loading="lazy"
        />
        <div className="gallery-quote">
          “Take your time.
          <br />
          The coffee is warm.”<span>SOSIEGO</span>
        </div>
      </div>
    </section>
  )
}
