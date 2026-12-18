import { useLayoutEffect } from 'react'

const REVEAL_SELECTORS = [
  '.manifesto-image',
  '.manifesto-body',
  '.menu-section .section-head',
  '.mn-tabs',
  '.story-photo',
  '.story-copy',
  '.gallery .section-head',
  '.gallery-grid > *',
  '.reviews > h2',
  '.review-image',
  '.reviews blockquote',
  '.visit-intro',
  '.visit-detail > div',
  '.map-embed',
  'footer .footer-brand',
  'footer .footer-links',
  'footer .footer-truck',
  'footer .footer-contact',
  'footer .footer-newsletter',
]

/** Fades and lifts sections into view as they scroll in, and adds a light parallax to the hero photo. */
export function useMotion() {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const els = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTORS.join(',')))
    els.forEach((el) => {
      const siblings = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.matches(REVEAL_SELECTORS.join(','))) : []
      el.style.setProperty('--rd', `${Math.max(0, siblings.indexOf(el)) * 0.09}s`)
      el.classList.add('reveal')
    })
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.classList.add('in')
          io.unobserve(e.target)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    els.forEach((el) => io.observe(el))

    const heroImg = document.querySelector<HTMLElement>('.hero-image')
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const y = window.scrollY
        if (heroImg && y < 1400) heroImg.style.setProperty('--py', `${(y * 0.07).toFixed(1)}px`)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])
}
