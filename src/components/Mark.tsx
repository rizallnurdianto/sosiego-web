export function Mark({ light = false }: { light?: boolean }) {
  return (
    <a href="#home" className={`brand ${light ? 'brand-light' : ''}`} aria-label="Sosiego home">
      <svg viewBox="0 0 66 25" aria-hidden>
        <path d="M3 16c10-1 12-10 22-8 8 2 11 10 20 7 7-2 9-8 18-10M7 20c9 0 12-7 20-6 7 1 10 7 18 7" />
      </svg>
      <span>sosiego</span>
    </a>
  )
}
