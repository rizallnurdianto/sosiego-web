import { useEffect, useState } from 'react'
import { Icon } from '../components/Icon'
import { testimonials } from '../data/testimonials'

export function Reviews() {
  const [testimonialIndex, setTestimonialIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => {
      setTestimonialIndex((current) => (current + 1) % testimonials.length)
    }, 5500)
    return () => window.clearInterval(timer)
  }, [])

  const changeTestimonial = (direction: number) => {
    setTestimonialIndex((current) => (current + direction + testimonials.length) % testimonials.length)
  }

  return (
    <section className="reviews">
      <h2>
        What our
        <br />
        friends say.
      </h2>
      <div className="review-image">
        <img src="/assets/place/evening-seats.webp" alt="Friends chatting at Sosiego" loading="lazy" />
      </div>
      <blockquote>
        <div className="testimonial-content" key={testimonialIndex}>
          <span>“</span>
          <p>{testimonials[testimonialIndex].quote}</p>
          <div className="review-author">
            <strong>{testimonials[testimonialIndex].name}</strong>
            <small>{testimonials[testimonialIndex].role}</small>
          </div>
        </div>
        <div className="testimonial-navigation">
          <div className="testimonial-dots" aria-label={`Testimonial ${testimonialIndex + 1} of ${testimonials.length}`}>
            {testimonials.map((testimonial, index) => (
              <button
                key={testimonial.name}
                className={index === testimonialIndex ? 'active' : ''}
                type="button"
                onClick={() => setTestimonialIndex(index)}
                aria-label={`View testimonial ${index + 1}`}
              />
            ))}
          </div>
          <div className="testimonial-arrows">
            <button type="button" onClick={() => changeTestimonial(-1)} aria-label="Previous testimonial">
              <Icon name="arrow" size={18} />
            </button>
            <button type="button" onClick={() => changeTestimonial(1)} aria-label="Next testimonial">
              <Icon name="arrow" size={18} />
            </button>
          </div>
        </div>
      </blockquote>
    </section>
  )
}
