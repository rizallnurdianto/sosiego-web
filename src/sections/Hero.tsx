import { site } from '../data/site'

export function Hero() {
  return (
    <section className="hero" id="home">
      <h1>
        <span className="hl">
          <span>Find Your Inner Peace</span>
        </span>
        <span className="hl">
          <span>
            <em>One cup at a time.</em>
          </span>
        </span>
      </h1>
      <div className="hero-image">
        <img src="/assets/place/plaza-day.webp" alt="Sosiego coffee truck and tents under the trees at the plaza" />
        <div className="hero-caption">
          <span>{site.location}</span>
          <span>Open daily, {site.hours}</span>
        </div>
      </div>
    </section>
  )
}
