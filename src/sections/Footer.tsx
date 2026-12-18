import { Icon } from '../components/Icon'
import { Mark } from '../components/Mark'
import { site } from '../data/site'

export function Footer() {
  return (
    <footer id="contact">
      <div className="footer-brand">
        <Mark light />
        <p>Find Your Inner Peace.</p>
      </div>
      <div className="footer-links">
        <span className="footer-label">Explore</span>
        <a href="#menu">Menu</a>
        <a href="#story">Our Story</a>
        <a href="#gallery">Gallery</a>
        <a href="#location">Location</a>
      </div>
      <div className="footer-truck">
        <span className="footer-label">Our Coffee Truck</span>
        <strong>Brewed on wheels.</strong>
        <p>Find the Sosiego coffee truck and enjoy a fresh cup right where we brew it.</p>
      </div>
      <div className="footer-contact">
        <span>FOLLOW OUR JOURNEY</span>
        <a className="social-link" href={site.instagram} target="_blank" rel="noreferrer">
          <Icon name="instagram" size={19} />
          <span>
            <strong>{site.handle}</strong>
          </span>
        </a>
        <a className="social-link" href={site.tiktok} target="_blank" rel="noreferrer">
          <Icon name="tiktok" size={19} />
          <span>
            <strong>{site.handle}</strong>
          </span>
        </a>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Sosiego Coffee. All Rights Reserved. Crafted with care, brewed with passion.</span>
      </div>
      <div className="footer-newsletter">
        <h3>coffee truck</h3>
      </div>
    </footer>
  )
}
