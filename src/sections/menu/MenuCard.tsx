import type { MenuCategory, MenuItem } from '../../data/menu'
import { MenuRow } from './MenuRow'

type Props = { category: MenuCategory; active: boolean; onOpenItem: (item: MenuItem) => void }

/** A category card: photo, short note and its price list. */
export function MenuCard({ category, active, onOpenItem }: Props) {
  const { dual } = category
  return (
    <article className={`mn-card ${active ? 'is-active' : ''}`}>
      <div className="mn-photo">
        <img src={category.image} alt={`${category.title} by Sosiego`} loading="lazy" />
      </div>
      <div className="mn-body">
        <h3>{category.title}</h3>
        <p>{category.note}</p>
        <div className="mn-list">
          {dual && (
            <div className="mn-row mn-head dual">
              <span />
              <span>Hot</span>
              <span>Cold</span>
            </div>
          )}
          {category.items.map((item) => (
            <MenuRow key={item.name} item={item} dual={dual} onOpen={onOpenItem} />
          ))}
        </div>
      </div>
    </article>
  )
}
