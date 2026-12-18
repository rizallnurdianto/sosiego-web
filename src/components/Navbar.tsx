import { useEffect, useState } from 'react'
import { navItems } from '../data/site'
import { Icon } from './Icon'
import { Mark } from './Mark'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <header className={`pl-nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="pl-bar">
        <Mark />
        <nav className="pl-links" aria-label="Main">
          {navItems.map((item) => (
            <a key={item.label} className="pl-trigger" href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="pl-actions">
          <a className="pl-cta" href="#menu">
            Explore Menu
          </a>
        </div>
        <button className="pl-burger" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation" aria-expanded={mobileOpen}>
          <Icon name={mobileOpen ? 'x' : 'menu'} />
        </button>
      </div>

      <div className={`pl-drawer ${mobileOpen ? 'show' : ''}`}>
        {navItems.map((item, i) => (
          <a
            key={item.label}
            className="pl-acc-link"
            style={{ transitionDelay: mobileOpen ? `${0.06 + i * 0.05}s` : '0s' }}
            href={item.href}
            onClick={() => setMobileOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <a className="pl-cta pl-cta-block" href="#menu" onClick={() => setMobileOpen(false)}>
          Explore Menu
        </a>
      </div>
    </header>
  )
}
