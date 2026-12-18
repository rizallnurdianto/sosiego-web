import { Icon } from '../components/Icon'
import { site } from '../data/site'

export function Visit() {
  return (
    <section className="visit" id="location">
      <div className="visit-intro">
        <p className="section-kicker light">Visit us</p>
        <h2>
          Find your pause
          <br />
          <em>with us.</em>
        </h2>
        <p>Find our coffee truck, choose your favorite seat, and enjoy an unhurried afternoon.</p>
      </div>
      <div className="visit-detail">
        <div>
          <Icon name="location" />
          <span>Location</span>
          <strong>
            {site.location}
            <br />
          </strong>
        </div>
        <div>
          <Icon name="clock" />
          <span>Operating hours</span>
          <strong>
            Every day ({site.hours})<br />
          </strong>
        </div>
      </div>
      <div className="map-embed">
        <iframe
          title="Sosiego location on Google Maps"
          src={`https://www.google.com/maps?q=${site.mapQuery}&z=17&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  )
}
