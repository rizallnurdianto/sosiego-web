import { useState } from 'react'
import { ItemPreview } from '../components/ItemPreview'
import { menu, menuGroups, type MenuGroup, type MenuItem } from '../data/menu'
import { MenuCard } from './menu/MenuCard'

export function Menu() {
  const [group, setGroup] = useState<MenuGroup>('Drinks')
  const [pickedCategory, setPickedCategory] = useState('coffee')
  const [preview, setPreview] = useState<MenuItem | null>(null)

  const categories = menu.filter((m) => m.group === group)
  // On phones only one category card is shown at a time; this is the one that is open.
  const activeId = categories.some((m) => m.id === pickedCategory) ? pickedCategory : categories[0].id

  return (
    <section className="menu-section" id="menu">
      <div className="section-head">
        <div>
          <p className="section-kicker light">Our menu</p>
          <h2>
            Thoughtfully
            <br />
            crafted favorites.
          </h2>
        </div>
        <p>From bold espresso to soft, creamy classics. Simple ingredients, prepared with care.</p>
      </div>

      <div className="mn-tabs" role="tablist" aria-label="Menu categories">
        {menuGroups.map((g) => (
          <button key={g} role="tab" aria-selected={group === g} className={group === g ? 'active' : ''} onClick={() => setGroup(g)}>
            {g}
          </button>
        ))}
      </div>
      {/* Phones: one row with every category, so there is only one level to choose from. */}
      <div className="mn-cats" role="tablist" aria-label="Categories">
        {menu.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={cat.id === activeId}
            className={cat.id === activeId ? 'active' : ''}
            onClick={(e) => {
              setGroup(cat.group)
              setPickedCategory(cat.id)
              e.currentTarget.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
            }}
          >
            <img src={cat.image} alt="" width={36} height={36} loading="lazy" />
            <span>{cat.title}</span>
          </button>
        ))}
      </div>

      <div className="mn-grid" key={group}>
        {categories.map((cat) => (
          <MenuCard key={cat.id} category={cat} active={cat.id === activeId} onOpenItem={setPreview} />
        ))}
      </div>
      <p className="mn-note">Prices in thousand rupiah (K)</p>
      {preview && <ItemPreview item={preview} onClose={() => setPreview(null)} />}
    </section>
  )
}
